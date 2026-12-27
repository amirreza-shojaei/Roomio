export interface StudentDashboard {
  student: { name: string; email: string };
  residence: {
    status: string; room_number: string; building: string; floor: string; wing: string;
    bed: string; bed_position: string; roommates_count: number; room_rating: number;
  };
  notifications: { id: number; title: string; description: string; time: string; read: boolean }[];
}
