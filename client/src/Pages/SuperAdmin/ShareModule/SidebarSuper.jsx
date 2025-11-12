import React from "react";
import { Link } from "react-router-dom";
import { useDispatch,useSelector } from "react-redux";
import { setMobileMenuExpand } from "../../../redux/screenWidthSlice";

function SidebarSuper() {
  const dispatch = useDispatch();
  const isMobile = useSelector((state) => state.screenWidth.isMobile);
  const isMenuExpand = useSelector((state) => state.screenWidth.isMenuExpand);

  const checkMenuExpand=()=>{
    if(isMenuExpand==true){
      dispatch(setMobileMenuExpand(!isMenuExpand));
    }
  }

  return (
    <>
    
      <div className={isMobile==true & isMenuExpand==false  ? 'sidebar mobile-sidebar' : 'sidebar'}>
        <div className="sidebar-top">
   
            <div className="sidebar-content">
              <h4 className="sidebar-heading">Super Admin</h4>
              <ul className="list-unstyled p-0 m-0 ul-top">
                <li>
                  <Link to="/super-admin" onClick={checkMenuExpand}>
                    <iconify-icon icon="radix-icons:dashboard"></iconify-icon>
                    <span>dashboard</span>
                  </Link>
                </li>
                <li>
                  <Link to="/super-admin/restaurants" onClick={checkMenuExpand}>
                    <iconify-icon icon="hugeicons:menu-restaurant"></iconify-icon>
                    <span>restaurants</span>
                  </Link>
                </li>
                <li>
                <Link to="/super-admin/plan" onClick={checkMenuExpand}>
  <iconify-icon icon="ic:outline-date-range"></iconify-icon>
  <span>Plan</span>
</Link>


                </li>
                <li>
                  <Link to="/super-admin/reports" onClick={checkMenuExpand}>
                    <iconify-icon icon="mdi:chart-bar"></iconify-icon>
                    <span>Reports</span>
                  </Link>
                </li>
              </ul>
            </div>
          
        </div>
        <div className="sidebar-btm">
          <button className="logout">
            <iconify-icon icon="humbleicons:logout"></iconify-icon>
            <span>logout</span>
          </button>
        </div>
      </div>
    </>
  );
}

export default SidebarSuper;
