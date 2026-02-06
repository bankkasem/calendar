// Thai Buddhist holidays (lunar-based) - approximate dates for 2020-2030
export const buddhistHolidayDates: Record<number, Record<string, string>> = {
  2020: {
    "02-08": "makhaBucha",
    "05-06": "visakhaBucha",
    "07-05": "asalhaBucha",
    "07-06": "buddhistLent",
  },
  2021: {
    "02-26": "makhaBucha",
    "05-26": "visakhaBucha",
    "07-24": "asalhaBucha",
    "07-25": "buddhistLent",
  },
  2022: {
    "02-16": "makhaBucha",
    "05-15": "visakhaBucha",
    "07-13": "asalhaBucha",
    "07-14": "buddhistLent",
  },
  2023: {
    "03-06": "makhaBucha",
    "06-03": "visakhaBucha",
    "08-01": "asalhaBucha",
    "08-02": "buddhistLent",
  },
  2024: {
    "02-24": "makhaBucha",
    "05-22": "visakhaBucha",
    "07-20": "asalhaBucha",
    "07-21": "buddhistLent",
  },
  2025: {
    "02-12": "makhaBucha",
    "05-12": "visakhaBucha",
    "07-10": "asalhaBucha",
    "07-11": "buddhistLent",
  },
  2026: {
    "03-03": "makhaBucha",
    "06-01": "visakhaBucha",
    "06-30": "asalhaBucha",
    "07-01": "buddhistLent",
  },
  2027: {
    "02-21": "makhaBucha",
    "05-20": "visakhaBucha",
    "07-18": "asalhaBucha",
    "07-19": "buddhistLent",
  },
  2028: {
    "02-10": "makhaBucha",
    "05-08": "visakhaBucha",
    "07-06": "asalhaBucha",
    "07-07": "buddhistLent",
  },
  2029: {
    "02-28": "makhaBucha",
    "05-27": "visakhaBucha",
    "07-25": "asalhaBucha",
    "07-26": "buddhistLent",
  },
  2030: {
    "02-17": "makhaBucha",
    "05-16": "visakhaBucha",
    "07-14": "asalhaBucha",
    "07-15": "buddhistLent",
  },
};

// Fixed holiday date-to-key mapping
export const fixedHolidayKeys: Record<string, string> = {
  "01-01": "newYear",
  "04-06": "chakri",
  "05-01": "labourDay",
  "05-04": "coronation",
  "06-03": "queenSuthida",
  "07-28": "kingBirthday",
  "08-12": "queenMother",
  "10-13": "kingBhumibolMemorial",
  "10-23": "kingChulalongkorn",
  "12-05": "kingBhumibolBirthday",
  "12-10": "constitution",
  "12-31": "newYearEve",
};

export const monthKeys = [
  "january",
  "february",
  "march",
  "april",
  "may",
  "june",
  "july",
  "august",
  "september",
  "october",
  "november",
  "december",
];

export const dayKeys = ["sun", "mon", "tue", "wed", "thu", "fri", "sat"];
