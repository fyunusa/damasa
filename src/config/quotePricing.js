export const quotePricing = {
  currency: "USD",
  registrationFeePerStudent: 3,
  registrationFeeWaivedFromStudents: 3,
  minimumMonthlyHoursPerStudent: 4,
  defaultMonthlyHoursPerProgramme: 4,
  maxMonthlyHoursPerProgramme: 40,
  programmes: [
    {
      id: "quran-reading",
      name: "Quran reading",
      description: "Build fluency and confidence in Quran recitation.",
      ratePerHour: 0.5,
    },
    {
      id: "tajweed",
      name: "Tajweed",
      description: "Learn the rules of clear, careful recitation.",
      ratePerHour: 0.5,
    },
    {
      id: "hifz",
      name: "Hifz",
      description: "Work toward memorisation at a supportive pace.",
      ratePerHour: 0.5,
    },
    {
      id: "arabic",
      name: "Arabic",
      description: "Learn Arabic letters, reading and foundations.",
      ratePerHour: 0.5,
    },
  ],
  monthlyHourDiscounts: [
    { minimumHoursPerStudent: 32, percent: 15, label: "32+ hours per student" },
    { minimumHoursPerStudent: 20, percent: 10, label: "20+ hours per student" },
    { minimumHoursPerStudent: 12, percent: 5, label: "12+ hours per student" },
  ],
  groupDiscounts: [
    { minimumStudents: 5, percent: 15, label: "5+ students enrolling together" },
    { minimumStudents: 3, percent: 10, label: "3+ students enrolling together" },
    { minimumStudents: 2, percent: 5, label: "2 students enrolling together" },
  ],
  holidayOffer: {
    startsOn: "2026-12-01",
    endsOn: "2027-01-31",
    percent: 50,
    maximumDiscountedHoursPerStudent: 20,
    newStudentsOnly: true,
  },
};
