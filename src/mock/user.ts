export interface User {
  id: number;
  name: string;
  email: string;
  role: "admin" | "user" | "manager";
  status: "active" | "inactive";
  createdAt: string;
  avatar?: string;
}

export const mockUsers: User[] = [
  {
    id: 1,
    name: "João Silva",
    email: "joao.silva@email.com",
    role: "admin",
    status: "active",
    createdAt: "2024-01-15",
  },
  {
    id: 2,
    name: "Maria Santos",
    email: "maria.santos@email.com",
    role: "manager",
    status: "active",
    createdAt: "2024-02-20",
  },
  {
    id: 3,
    name: "Pedro Oliveira",
    email: "pedro.oliveira@email.com",
    role: "user",
    status: "inactive",
    createdAt: "2024-03-10",
  },
  {
    id: 4,
    name: "Ana Costa",
    email: "ana.costa@email.com",
    role: "user",
    status: "active",
    createdAt: "2024-04-05",
  },
  {
    id: 5,
    name: "Carlos Pereira",
    email: "carlos.pereira@email.com",
    role: "manager",
    status: "active",
    createdAt: "2024-05-12",
  },
  {
    id: 6,
    name: "Juliana Ferreira",
    email: "juliana.ferreira@email.com",
    role: "user",
    status: "active",
    createdAt: "2024-06-18",
  },
  {
    id: 7,
    name: "Roberto Alves",
    email: "roberto.alves@email.com",
    role: "admin",
    status: "active",
    createdAt: "2024-07-22",
  },
  {
    id: 8,
    name: "Fernanda Lima",
    email: "fernanda.lima@email.com",
    role: "user",
    status: "inactive",
    createdAt: "2024-08-30",
  },
  {
    id: 9,
    name: "João Fernandes",
    email: "Joao.fernandes@email.com",
    role: "user",
    status: "inactive",
    createdAt: "2024-08-30",
  },
  {
    id: 10,
    name: "Andrea Lima",
    email: "andrea.lima@email.com",
    role: "user",
    status: "inactive",
    createdAt: "2024-08-30",
  },
  {
    id: 11,
    name: "Yuri Menezes",
    email: "yuri.menezes@email.com",
    role: "user",
    status: "inactive",
    createdAt: "2024-08-30",
  },
];
