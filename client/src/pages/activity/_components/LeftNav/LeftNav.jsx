import { Link,Button } from "../../../../components";
import "./LeftNav.css"
const LeftNav=()=>{
    return(
        <div className="lnv_wrapper">
            <Button className="lnv_btn lnv_btn_selected" >Quest</Button>
            <Button className="lnv_btn">Member</Button>
            <Button className="lnv_btn">Setting</Button>
        </div>
    )
}
export default LeftNav;