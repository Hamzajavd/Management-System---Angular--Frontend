  export interface UserRegistrationModel {
    full_name: string;
    email: string;
    password?: string; 
    role: 'admin' | 'player' | 'scout' | 'coach' | 'physio';
    age?: number | null;
    position?: string | null;
    jersey_number?: number | null;
    user_id?: number;
    added_by?: number | null;
    created_at?: Date;
  }