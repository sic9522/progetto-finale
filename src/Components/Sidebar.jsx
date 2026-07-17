import Accedi from "./Accedi";
import Logo from "./Logo";
import Preferiti from "./Preferiti";
import Search from "./Search";
function Sidebar() {
  return (
    <div className="d-flex flex-column align-items-center justify-content-between h-100">
      <div className="w-100">
        <div className="px-3 pt-3">
          <div className="mb-4">
            <Logo />
          </div>
          <div className="mb-4">
            <Search />
          </div>
        </div>
        <div>
          <Preferiti />
        </div>
      </div>
      <div className="w-100">
        <Accedi />
      </div>
    </div>
  );
}
export default Sidebar;
