
import Parent from "./parent.js";

class Child extends Parent{

    constructor(name,age,grade){
        super(name,age);
        this.grade=grade;
    }

    getChilddetails(){
        const Parentdetails=super.getDetails();
        return `${Parentdetails},Grade:${this.grade}`;
    }
}
export default Child;