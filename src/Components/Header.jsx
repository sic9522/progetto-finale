import { Container } from "react-bootstrap";
import Logo from "./Logo";
import Search from "./Search";
import User from "./User";
function Header () {
    return (
        <Container fluid className="bg-dark d-md-none py-3 px-4 d-flex align-items-center justify-content-between">
            <Logo/>
            <Search/>
            <User/>
        </Container>
    )
}
export default Header
