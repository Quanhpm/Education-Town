import { PrismaClient } from '@prisma/client';

interface StudentFeeCalculation {
  studentId: number;
  studentName: string;
  classId: number;
  className: string;
  totalSessions: number;
  attendedSessions: number;
  feePerSession: number;
  totalFee: number;
}

interface TeacherSalaryCalculation {
  teacherId: number;
  teacherName: string;
  classId: number;
  className: string;
  totalSessions: number;
  totalStudentsAttended: number;
  ratePerStudentSession: number;
  totalSalary: number;
}

interface MonthlyBilling {
  month: string;
  year: number;
  studentFees: StudentFeeCalculation[];
  teacherSalaries: TeacherSalaryCalculation[];
  totalStudentFees: number;
  totalTeacherSalaries: number;
  profit: number;
}

export class BillingService {
  constructor(private prisma: PrismaClient) {}

  /**
   * Tính học phí của một học sinh trong khoảng thời gian
   */
  async calculateStudentFee(
    studentId: number,
    startDate: Date,
    endDate: Date
  ): Promise<StudentFeeCalculation[]> {
    // Lấy tất cả các lớp mà học sinh đã tham gia
    const enrollments = await this.prisma.enrollment.findMany({
      where: { studentId },
      include: {
        class: {
          include: {
            sessions: {
              where: {
                taughtAt: {
                  gte: startDate,
                  lte: endDate,
                },
              },
              include: {
                attendances: {
                  where: {
                    studentId,
                    flag: 'PRESENT', // Chỉ tính những buổi có mặt
                  },
                },
              },
            },
          },
        },
        student: true,
      },
    });

    const calculations: StudentFeeCalculation[] = [];

    for (const enrollment of enrollments) {
      const totalSessions = enrollment.class.sessions.length;
      const attendedSessions = enrollment.class.sessions.filter(
        (session) => session.attendances.length > 0
      ).length;

      // Lấy học phí: ưu tiên studentFeePerSession của enrollment, nếu không có thì lấy default
      const feePerSession =
        enrollment.studentFeePerSession?.toNumber() ||
        enrollment.class.defaultStudentFeePerSession?.toNumber() ||
        0;

      const totalFee = attendedSessions * feePerSession;

      calculations.push({
        studentId: enrollment.studentId,
        studentName: enrollment.student.name,
        classId: enrollment.classId,
        className: enrollment.class.name,
        totalSessions,
        attendedSessions,
        feePerSession,
        totalFee,
      });
    }

    return calculations;
  }

  /**
   * Tính lương giáo viên trong khoảng thời gian
   * Công thức: Tổng (số học sinh có mặt mỗi buổi × lương/học sinh/buổi)
   */
  async calculateTeacherSalary(
    teacherId: number,
    startDate: Date,
    endDate: Date
  ): Promise<TeacherSalaryCalculation[]> {
    const teacher = await this.prisma.teacher.findUnique({
      where: { id: teacherId },
      include: {
        classes: {
          include: {
            sessions: {
              where: {
                taughtAt: {
                  gte: startDate,
                  lte: endDate,
                },
              },
              include: {
                attendances: {
                  where: {
                    flag: 'PRESENT', // Chỉ tính học sinh có mặt
                  },
                },
              },
            },
          },
        },
      },
    });

    if (!teacher) {
      throw new Error(`Teacher with id ${teacherId} not found`);
    }

    const calculations: TeacherSalaryCalculation[] = [];
    const ratePerStudentSession = teacher.ratePerStudentSession?.toNumber() || 0;

    for (const classData of teacher.classes) {
      const totalSessions = classData.sessions.length;
      
      // Tính tổng số học sinh có mặt trong tất cả các buổi
      const totalStudentsAttended = classData.sessions.reduce(
        (sum, session) => sum + session.attendances.length,
        0
      );

      const totalSalary = totalStudentsAttended * ratePerStudentSession;

      if (totalSessions > 0) {
        calculations.push({
          teacherId: teacher.id,
          teacherName: teacher.name,
          classId: classData.id,
          className: classData.name,
          totalSessions,
          totalStudentsAttended,
          ratePerStudentSession,
          totalSalary,
        });
      }
    }

    return calculations;
  }

  /**
   * Tạo báo cáo tài chính tháng cho toàn bộ trung tâm
   */
  async generateMonthlyBilling(year: number, month: number): Promise<MonthlyBilling> {
    const startDate = new Date(year, month - 1, 1);
    const endDate = new Date(year, month, 0, 23, 59, 59);

    // Lấy tất cả học sinh
    const students = await this.prisma.student.findMany();
    const allStudentFees: StudentFeeCalculation[] = [];

    for (const student of students) {
      const fees = await this.calculateStudentFee(student.id, startDate, endDate);
      allStudentFees.push(...fees);
    }

    // Lấy tất cả giáo viên
    const teachers = await this.prisma.teacher.findMany();
    const allTeacherSalaries: TeacherSalaryCalculation[] = [];

    for (const teacher of teachers) {
      const salaries = await this.calculateTeacherSalary(
        teacher.id,
        startDate,
        endDate
      );
      allTeacherSalaries.push(...salaries);
    }

    const totalStudentFees = allStudentFees.reduce(
      (sum, fee) => sum + fee.totalFee,
      0
    );
    const totalTeacherSalaries = allTeacherSalaries.reduce(
      (sum, salary) => sum + salary.totalSalary,
      0
    );

    return {
      month: `${month}/${year}`,
      year,
      studentFees: allStudentFees,
      teacherSalaries: allTeacherSalaries,
      totalStudentFees,
      totalTeacherSalaries,
      profit: totalStudentFees - totalTeacherSalaries,
    };
  }

  /**
   * Lấy báo cáo chi tiết học phí cho một học sinh
   */
  async getStudentBilling(studentId: number, year: number, month: number) {
    const startDate = new Date(year, month - 1, 1);
    const endDate = new Date(year, month, 0, 23, 59, 59);

    const fees = await this.calculateStudentFee(studentId, startDate, endDate);
    const totalFee = fees.reduce((sum, fee) => sum + fee.totalFee, 0);

    return {
      studentId,
      month: `${month}/${year}`,
      classes: fees,
      totalFee,
    };
  }

  /**
   * Lấy báo cáo lương cho một giáo viên
   */
  async getTeacherBilling(teacherId: number, year: number, month: number) {
    const startDate = new Date(year, month - 1, 1);
    const endDate = new Date(year, month, 0, 23, 59, 59);

    const salaries = await this.calculateTeacherSalary(teacherId, startDate, endDate);
    const totalSalary = salaries.reduce((sum, sal) => sum + sal.totalSalary, 0);

    return {
      teacherId,
      month: `${month}/${year}`,
      classes: salaries,
      totalSalary,
    };
  }
}
