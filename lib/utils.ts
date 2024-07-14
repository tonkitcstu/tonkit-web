import { type ClassValue, clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function roleTagToRoleString(roleTag: string) {
  const roleMapping: { [key: string]: string } = {
    professor_0_assistant: 'Assistant Professor',
    professor_1_accociate: 'Accociate Professor',
    student_0_phd: 'PhD Student',
    student_1_master: "Master's Student",
    student_2_fourth_year: 'Fourth Year Student',
    student_3_third_year: 'Third Year Student',
    student_4_second_year: 'Second Year Student',
    student_5_first_year: 'First Year Student',
  };

  let role = 'not specific';
  if (roleMapping[roleTag] != '') {
    role = roleMapping[roleTag];
  }
  return role;
}
