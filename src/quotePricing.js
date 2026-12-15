export const quotePricing = {
  currency: "USD",
  registrationFeePerStudent: 3,
  registrationFeeWaivedFromStudents: 3,
  defaultMonthlyHoursPerProgramme: 4,
  maxMonthlyHoursPerProgramme: 40,
  programmes: [
    {
      id: "quran-reading",
      name: "Quran reading",
      description: "Build fluency and confidence in Quran recitation.",
      ratePerHour: 1,
    },
    {
      id: "tajweed",
      name: "Tajweed",
      description: "Learn the rules of clear, careful recitation.",
      ratePerHour: 1.25,
    },
    {
      id: "hifz",
      name: "Hifz",
      description: "Work toward memorisation at a supportive pace.",
      ratePerHour: 1.25,
    },
    {
      id: "arabic",
      name: "Arabic",
      description: "Learn Arabic letters, reading and foundations.",
      ratePerHour: 1,
    },
  ],
  monthlyHourDiscounts: [
    { minimumHoursPerStudent: 20, percent: 15, label: "20+ hours per student" },
    { minimumHoursPerStudent: 12, percent: 10, label: "12+ hours per student" },
    { minimumHoursPerStudent: 8, percent: 5, label: "8+ hours per student" },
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
