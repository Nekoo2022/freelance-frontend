export function MapDays() {
  const daysArray = [];
  for (let i = 1; i <= 30; i++) {
    const daysName = DaysNamedParse(i);
    daysArray.push({ i, daysName });
  }

  return daysArray;
}

export function DaysNamedParse(day: number) {
  const val = day > 10 ? (day > 20 ? day % 10 : day) : day % 10;
  switch (val) {
    case 0:
      return "дней";
    case 1:
      return "день";
    case 2:
      return "дня";
    case 3:
      return "дня";
    case 4:
      return "дня";
    case 5:
      return "дней";
    case 6:
      return "дней";
    case 7:
      return "дней";
    case 8:
      return "дней";
    case 9:
      return "дней";
    case 10:
      return "дней";
    case 11:
      return "дней";
    case 12:
      return "дней";
    case 13:
      return "дней";
    case 14:
      return "дней";
    case 15:
      return "дней";
    case 16:
      return "дней";
    case 17:
      return "дней";
    case 18:
      return "дней";
    case 19:
      return "дней";
    case 20:
      return "дней";
  }
}
