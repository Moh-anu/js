class students {
    constructor(name, age, gender, phone, email, course, marks) {
        this.name = name;
        this.age = age;
        this.gender = gender;
        this.phone = phone;
        this.email = email;
        this.course = course;
        this.marks = marks;
    }
    data() {
        console.log(this.name+ this.age+ this.gender+ this.phone+ this.email+ this.course+ this.marks)
  }
}
  const details = new students( "Anu", 24, "Female", 7788996644, "anushakasarapu6@gmail.com", "ui/ux", 90);
  details.data();
const details1 = new students("sanju", 24, "female", 8691223344, "sanju.potti123@gmail.com", "java", 89);
details1.data();
