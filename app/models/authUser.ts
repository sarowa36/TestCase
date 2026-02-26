export class authUser {
  id: number=0;
  username: string="";
  email: string="";
  firstName: string="";
  lastName: string="";
  gender: string="";
  image: string="";
  static createDefaultUser(): authUser {
    return {
      id: 0,
      username: "",
      email: "",
      firstName: "",
      lastName: "",
      gender: "",
      image: "",
    }
  }
}