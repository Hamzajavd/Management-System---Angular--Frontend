export interface PlayerModel {
  player_id?: number;
  name: string;
  age: number; 
  total_goals: number;
  total_assists:number;
  total_matches:number;              
  position: string;
  jersey_number: number;
  status: 'active' | 'injured' | 'on-loan'; 
  player_image?: string;     
  private_email?: string; 
  added_by?: string;         
  creator_name?: string;     
  created_at?: Date | string;
}


export interface PlayerProfileModel {
  info: {
    name: string;
    total_goals: number;
    total_assists: number;
    total_matches: number;
    // Agar aap mazeed basic info (age, image) bhi upar wali SQL query mein add karein toh yahan likh sakte hain:
    player_image?: string;
    position?: string;
  };
  history: Array<{
    match_date: string | Date;
    opponent_team: string;
    goals: number;
    assists: number;
  }>;
}