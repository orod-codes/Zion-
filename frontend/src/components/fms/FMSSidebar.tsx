import { useCallback, useEffect, useRef, useState } from "react";
import { Link, useLocation } from "react-router";
import { useAuth } from "../../context/AuthContext";
import { useSidebar } from "../../context/SidebarContext";

// Import icons
import {
  BoxCubeIcon,
  CalenderIcon,
  ChevronDownIcon,
  GridIcon,
  HorizontaLDots,
  ListIcon,
  PageIcon,
  PieChartIcon,
  PlugInIcon,
  TableIcon,
  UserCircleIcon,
} from "../../icons";

type NavItem = {
  name: string;
  icon: React.ReactNode;
  path?: string;
  subItems?: { name: string; path: string; pro?: boolean; new?: boolean }[];
  roles?: string[];
};

// Admin navigation items
const adminNavItems: NavItem[] = [
  {
    icon: <GridIcon />,
    name: "Dashboard",
    path: "/admin/dashboard",
    roles: ["admin"],
  },
  {
    icon: <UserCircleIcon />,
    name: "User Management",
    subItems: [
      { name: "All Users", path: "/admin/users" },
      { name: "Supervisors", path: "/admin/supervisors" },
      { name: "Farmers", path: "/admin/farmers" },
      { name: "Investors", path: "/admin/investors" },
      { name: "Buyers", path: "/admin/buyers" },
    ],
    roles: ["admin"],
  },
  {
    name: "Farm Management",
    icon: <BoxCubeIcon />,
    subItems: [
      { name: "All Farms", path: "/admin/farms" },
      { name: "Farm Analytics", path: "/admin/farms/analytics" },
    ],
    roles: ["admin"],
  },
  {
    name: "Products",
    icon: <ListIcon />,
    subItems: [
      { name: "All Products", path: "/admin/products" },
      { name: "Product Categories", path: "/admin/products/categories" },
    ],
    roles: ["admin"],
  },
  {
    name: "Lands",
    icon: <PageIcon />,
    subItems: [
      { name: "All Lands", path: "/admin/lands" },
      { name: "Land Transactions", path: "/admin/lands/transactions" },
    ],
    roles: ["admin"],
  },
  {
    name: "Analytics",
    icon: <PieChartIcon />,
    subItems: [
      { name: "System Analytics", path: "/admin/analytics" },
      { name: "Financial Reports", path: "/admin/analytics/financial" },
      { name: "User Reports", path: "/admin/analytics/users" },
    ],
    roles: ["admin"],
  },
  {
    name: "Sectors",
    icon: <BoxCubeIcon />,
    subItems: [
      { name: "Fisheries", path: "/sectors/fisheries" },
      { name: "Forestry", path: "/sectors/forestry" },
      { name: "Agro-Processing", path: "/sectors/agro-processing" },
    ],
    roles: ["admin"],
  },
];

// Supervisor navigation items
const supervisorNavItems: NavItem[] = [
  {
    icon: <GridIcon />,
    name: "Dashboard",
    path: "/supervisor/dashboard",
    roles: ["supervisor"],
  },
  {
    icon: <UserCircleIcon />,
    name: "Farmer Management",
    subItems: [
      { name: "My Farmers", path: "/supervisor/farmers" },
      { name: "Add Farmer", path: "/supervisor/farmers/add" },
    ],
    roles: ["supervisor"],
  },
  {
    name: "Content Management",
    icon: <ListIcon />,
    subItems: [
      { name: "Farm Products", path: "/supervisor/products" },
      { name: "Add Product", path: "/supervisor/products/add" },
      { name: "Land Listings", path: "/supervisor/lands" },
      { name: "Add Land", path: "/supervisor/lands/add" },
    ],
    roles: ["supervisor"],
  },
  {
    name: "Analytics",
    icon: <PieChartIcon />,
    subItems: [
      { name: "Farm Analytics", path: "/supervisor/analytics" },
      { name: "Sales Reports", path: "/supervisor/analytics/sales" },
    ],
    roles: ["supervisor"],
  },
  {
    name: "Sectors",
    icon: <BoxCubeIcon />,
    subItems: [
      { name: "Fisheries", path: "/sectors/fisheries" },
      { name: "Forestry", path: "/sectors/forestry" },
      { name: "Agro-Processing", path: "/sectors/agro-processing" },
    ],
    roles: ["supervisor"],
  },
];

// Farmer navigation items
const farmerNavItems: NavItem[] = [
  {
    icon: <GridIcon />,
    name: "Dashboard",
    path: "/farmer/dashboard",
    roles: ["farmer"],
  },
  {
    name: "My Farm",
    icon: <BoxCubeIcon />,
    subItems: [
      { name: "Farm Overview", path: "/farmer/farm" },
      { name: "Crops", path: "/farmer/crops" },
      { name: "Livestock", path: "/farmer/livestock" },
    ],
    roles: ["farmer"],
  },
  {
    name: "Products",
    icon: <ListIcon />,
    subItems: [
      { name: "My Products", path: "/farmer/products" },
      { name: "Add Product", path: "/farmer/products/add" },
      { name: "Sales History", path: "/farmer/products/sales" },
    ],
    roles: ["farmer"],
  },
  {
    name: "Analytics",
    icon: <PieChartIcon />,
    path: "/farmer/analytics",
    roles: ["farmer"],
  },
  {
    name: "Sectors",
    icon: <BoxCubeIcon />,
    subItems: [
      { name: "Fisheries", path: "/sectors/fisheries" },
      { name: "Forestry", path: "/sectors/forestry" },
      { name: "Agro-Processing", path: "/sectors/agro-processing" },
    ],
    roles: ["farmer"],
  },
];

// Investor navigation items
const investorNavItems: NavItem[] = [
  {
    icon: <GridIcon />,
    name: "Dashboard",
    path: "/investor/dashboard",
    roles: ["investor"],
  },
  {
    name: "Investments",
    icon: <BoxCubeIcon />,
    subItems: [
      { name: "My Investments", path: "/investor/investments" },
      { name: "Available Farms", path: "/investor/farms" },
      { name: "Land Opportunities", path: "/investor/lands" },
    ],
    roles: ["investor"],
  },
  {
    name: "Products",
    icon: <ListIcon />,
    subItems: [
      { name: "Browse Products", path: "/investor/products" },
      { name: "Purchase History", path: "/investor/orders" },
    ],
    roles: ["investor"],
  },
  {
    name: "Portfolio",
    icon: <PieChartIcon />,
    path: "/investor/portfolio",
    roles: ["investor"],
  },
  {
    name: "Sectors",
    icon: <BoxCubeIcon />,
    subItems: [
      { name: "Fisheries", path: "/sectors/fisheries" },
      { name: "Forestry", path: "/sectors/forestry" },
      { name: "Agro-Processing", path: "/sectors/agro-processing" },
    ],
    roles: ["investor"],
  },
];

// Buyer navigation items
const buyerNavItems: NavItem[] = [
  {
    icon: <GridIcon />,
    name: "Dashboard",
    path: "/buyer/dashboard",
    roles: ["buyer"],
  },
  {
    name: "Products",
    icon: <ListIcon />,
    subItems: [
      { name: "Browse Products", path: "/buyer/products" },
      { name: "My Orders", path: "/buyer/orders" },
      { name: "Wishlist", path: "/buyer/wishlist" },
    ],
    roles: ["buyer"],
  },
  {
    name: "Payments",
    icon: <TableIcon />,
    subItems: [
      { name: "Payment History", path: "/buyer/payments" },
      { name: "Payment Methods", path: "/buyer/payment-methods" },
    ],
    roles: ["buyer"],
  },
  {
    name: "Sectors",
    icon: <BoxCubeIcon />,
    subItems: [
      { name: "Fisheries", path: "/sectors/fisheries" },
      { name: "Forestry", path: "/sectors/forestry" },
      { name: "Agro-Processing", path: "/sectors/agro-processing" },
    ],
    roles: ["buyer"],
  },
];

// Cooperative navigation items
const cooperativeNavItems: NavItem[] = [
  {
    icon: <GridIcon />,
    name: "Dashboard",
    path: "/cooperative/dashboard",
    roles: ["cooperative"],
  },
  {
    icon: <UserCircleIcon />,
    name: "Member Management",
    subItems: [
      { name: "All Members", path: "/cooperative/members" },
      { name: "Add Member", path: "/cooperative/members/add" },
      { name: "Member Analytics", path: "/cooperative/members/analytics" },
    ],
    roles: ["cooperative"],
  },
  {
    name: "Farm Management",
    icon: <BoxCubeIcon />,
    subItems: [
      { name: "Member Farms", path: "/cooperative/farms" },
      { name: "Farm Analytics", path: "/cooperative/farms/analytics" },
      { name: "Collective Projects", path: "/cooperative/projects" },
    ],
    roles: ["cooperative"],
  },
  {
    name: "Market Operations",
    icon: <ListIcon />,
    subItems: [
      { name: "Product Marketplace", path: "/cooperative/products" },
      { name: "Bulk Sales", path: "/cooperative/sales" },
      { name: "Price Management", path: "/cooperative/pricing" },
    ],
    roles: ["cooperative"],
  },
  {
    name: "Analytics",
    icon: <PieChartIcon />,
    subItems: [
      { name: "Cooperative Analytics", path: "/cooperative/analytics" },
      { name: "Financial Reports", path: "/cooperative/reports/financial" },
      { name: "Member Reports", path: "/cooperative/reports/members" },
    ],
    roles: ["cooperative"],
  },
  {
    name: "Sectors",
    icon: <BoxCubeIcon />,
    subItems: [
      { name: "Fisheries", path: "/sectors/fisheries" },
      { name: "Forestry", path: "/sectors/forestry" },
      { name: "Agro-Processing", path: "/sectors/agro-processing" },
    ],
    roles: ["cooperative"],
  },
];

// Government navigation items
const governmentNavItems: NavItem[] = [
  {
    icon: <GridIcon />,
    name: "Dashboard",
    path: "/government/dashboard",
    roles: ["government"],
  },
  {
    icon: <UserCircleIcon />,
    name: "Regional Management",
    subItems: [
      { name: "Regional Overview", path: "/government/regions" },
      { name: "Regional Analytics", path: "/government/regions/analytics" },
      { name: "Policy Management", path: "/government/policies" },
    ],
    roles: ["government"],
  },
  {
    name: "Subsidy Management",
    icon: <BoxCubeIcon />,
    subItems: [
      { name: "Subsidy Applications", path: "/government/subsidies" },
      { name: "Approval Queue", path: "/government/subsidies/approve" },
      { name: "Subsidy Reports", path: "/government/subsidies/reports" },
    ],
    roles: ["government"],
  },
  {
    name: "Inspections",
    icon: <ListIcon />,
    subItems: [
      { name: "Schedule Inspections", path: "/government/inspections" },
      { name: "Inspection Reports", path: "/government/inspections/reports" },
      { name: "Compliance Tracking", path: "/government/compliance" },
    ],
    roles: ["government"],
  },
  {
    name: "Analytics",
    icon: <PieChartIcon />,
    subItems: [
      { name: "Regional Analytics", path: "/government/analytics" },
      { name: "Policy Impact", path: "/government/analytics/policy" },
      { name: "Economic Reports", path: "/government/reports/economic" },
    ],
    roles: ["government"],
  },
  {
    name: "Sectors",
    icon: <BoxCubeIcon />,
    subItems: [
      { name: "Fisheries", path: "/sectors/fisheries" },
      { name: "Forestry", path: "/sectors/forestry" },
      { name: "Agro-Processing", path: "/sectors/agro-processing" },
    ],
    roles: ["government"],
  },
];

// NGO navigation items
const ngoNavItems: NavItem[] = [
  {
    icon: <GridIcon />,
    name: "Dashboard",
    path: "/ngo/dashboard",
    roles: ["ngo"],
  },
  {
    icon: <UserCircleIcon />,
    name: "Project Management",
    subItems: [
      { name: "All Projects", path: "/ngo/projects" },
      { name: "Create Project", path: "/ngo/projects/create" },
      { name: "Project Analytics", path: "/ngo/projects/analytics" },
    ],
    roles: ["ngo"],
  },
  {
    name: "Beneficiary Management",
    icon: <BoxCubeIcon />,
    subItems: [
      { name: "All Beneficiaries", path: "/ngo/beneficiaries" },
      { name: "Add Beneficiary", path: "/ngo/beneficiaries/add" },
      { name: "Impact Assessment", path: "/ngo/impact" },
    ],
    roles: ["ngo"],
  },
  {
    name: "Programs",
    icon: <ListIcon />,
    subItems: [
      { name: "Active Programs", path: "/ngo/programs" },
      { name: "Training Programs", path: "/ngo/training" },
      { name: "Capacity Building", path: "/ngo/capacity" },
    ],
    roles: ["ngo"],
  },
  {
    name: "Analytics",
    icon: <PieChartIcon />,
    subItems: [
      { name: "Impact Analytics", path: "/ngo/analytics" },
      { name: "Project Reports", path: "/ngo/reports/projects" },
      { name: "Beneficiary Reports", path: "/ngo/reports/beneficiaries" },
    ],
    roles: ["ngo"],
  },
  {
    name: "Sectors",
    icon: <BoxCubeIcon />,
    subItems: [
      { name: "Fisheries", path: "/sectors/fisheries" },
      { name: "Forestry", path: "/sectors/forestry" },
      { name: "Agro-Processing", path: "/sectors/agro-processing" },
    ],
    roles: ["ngo"],
  },
];

// Researcher navigation items
const researcherNavItems: NavItem[] = [
  {
    icon: <GridIcon />,
    name: "Dashboard",
    path: "/researcher/dashboard",
    roles: ["researcher"],
  },
  {
    icon: <UserCircleIcon />,
    name: "Research Studies",
    subItems: [
      { name: "All Studies", path: "/researcher/studies" },
      { name: "Create Study", path: "/researcher/studies/create" },
      { name: "Study Analytics", path: "/researcher/studies/analytics" },
    ],
    roles: ["researcher"],
  },
  {
    name: "Data Access",
    icon: <BoxCubeIcon />,
    subItems: [
      { name: "Data Explorer", path: "/researcher/data" },
      { name: "Export Data", path: "/researcher/data/export" },
      { name: "Data Analytics", path: "/researcher/data/analytics" },
    ],
    roles: ["researcher"],
  },
  {
    name: "Publications",
    icon: <ListIcon />,
    subItems: [
      { name: "My Publications", path: "/researcher/publications" },
      { name: "Research Papers", path: "/researcher/papers" },
      { name: "Collaborations", path: "/researcher/collaborations" },
    ],
    roles: ["researcher"],
  },
  {
    name: "Analytics",
    icon: <PieChartIcon />,
    subItems: [
      { name: "Research Analytics", path: "/researcher/analytics" },
      { name: "Data Insights", path: "/researcher/insights" },
      { name: "Research Reports", path: "/researcher/reports" },
    ],
    roles: ["researcher"],
  },
  {
    name: "Sectors",
    icon: <BoxCubeIcon />,
    subItems: [
      { name: "Fisheries", path: "/sectors/fisheries" },
      { name: "Forestry", path: "/sectors/forestry" },
      { name: "Agro-Processing", path: "/sectors/agro-processing" },
    ],
    roles: ["researcher"],
  },
];

const FMSSidebar: React.FC = () => {
  const { isExpanded, isMobileOpen, isHovered, setIsHovered } = useSidebar();
  const { user, hasAnyRole } = useAuth();
  const location = useLocation();

  const [openSubmenu, setOpenSubmenu] = useState<{
    type: "main" | "others";
    index: number;
  } | null>(null);
  const [subMenuHeight, setSubMenuHeight] = useState<Record<string, number>>({});
  const subMenuRefs = useRef<Record<string, HTMLDivElement | null>>({});

  // Get navigation items based on user role
  const getNavItems = (): NavItem[] => {
    if (!user) return [];
    
    if (hasAnyRole(["admin"])) return adminNavItems;
    if (hasAnyRole(["supervisor"])) return supervisorNavItems;
    if (hasAnyRole(["farmer"])) return farmerNavItems;
    if (hasAnyRole(["investor"])) return investorNavItems;
    if (hasAnyRole(["buyer"])) return buyerNavItems;
    if (hasAnyRole(["cooperative"])) return cooperativeNavItems;
    if (hasAnyRole(["government"])) return governmentNavItems;
    if (hasAnyRole(["ngo"])) return ngoNavItems;
    if (hasAnyRole(["researcher"])) return researcherNavItems;
    
    return [];
  };

  const navItems = getNavItems();

  const isActive = useCallback(
    (path: string) => location.pathname === path,
    [location.pathname]
  );

  useEffect(() => {
    let submenuMatched = false;
    navItems.forEach((nav, index) => {
      if (nav.subItems) {
        nav.subItems.forEach((subItem) => {
          if (isActive(subItem.path)) {
            setOpenSubmenu({
              type: "main",
              index,
            });
            submenuMatched = true;
          }
        });
      }
    });

    if (!submenuMatched) {
      setOpenSubmenu(null);
    }
  }, [location, isActive, navItems]);

  useEffect(() => {
    if (openSubmenu !== null) {
      const key = `${openSubmenu.type}-${openSubmenu.index}`;
      if (subMenuRefs.current[key]) {
        setSubMenuHeight((prevHeights) => ({
          ...prevHeights,
          [key]: subMenuRefs.current[key]?.scrollHeight || 0,
        }));
      }
    }
  }, [openSubmenu]);

  const handleSubmenuToggle = (index: number, menuType: "main" | "others") => {
    setOpenSubmenu((prevOpenSubmenu) => {
      if (
        prevOpenSubmenu &&
        prevOpenSubmenu.type === menuType &&
        prevOpenSubmenu.index === index
      ) {
        return null;
      }
      return { type: menuType, index };
    });
  };

  const renderMenuItems = (items: NavItem[], menuType: "main" | "others") => (
    <ul className="flex flex-col gap-4">
      {items.map((nav, index) => (
        <li key={nav.name}>
          {nav.subItems ? (
            <button
              onClick={() => handleSubmenuToggle(index, menuType)}
              className={`menu-item group ${
                openSubmenu?.type === menuType && openSubmenu?.index === index
                  ? "menu-item-active"
                  : "menu-item-inactive"
              } cursor-pointer ${
                !isExpanded && !isHovered
                  ? "lg:justify-center"
                  : "lg:justify-start"
              }`}
            >
              <span
                className={`menu-item-icon-size  ${
                  openSubmenu?.type === menuType && openSubmenu?.index === index
                    ? "menu-item-icon-active"
                    : "menu-item-icon-inactive"
                }`}
              >
                {nav.icon}
              </span>
              {(isExpanded || isHovered || isMobileOpen) && (
                <span className="menu-item-text">{nav.name}</span>
              )}
              {(isExpanded || isHovered || isMobileOpen) && (
                <ChevronDownIcon
                  className={`ml-auto w-5 h-5 transition-transform duration-200 ${
                    openSubmenu?.type === menuType &&
                    openSubmenu?.index === index
                      ? "rotate-180 text-brand-500"
                      : ""
                  }`}
                />
              )}
            </button>
          ) : (
            nav.path && (
              <Link
                to={nav.path}
                className={`menu-item group ${
                  isActive(nav.path) ? "menu-item-active" : "menu-item-inactive"
                }`}
              >
                <span
                  className={`menu-item-icon-size ${
                    isActive(nav.path)
                      ? "menu-item-icon-active"
                      : "menu-item-icon-inactive"
                  }`}
                >
                  {nav.icon}
                </span>
                {(isExpanded || isHovered || isMobileOpen) && (
                  <span className="menu-item-text">{nav.name}</span>
                )}
              </Link>
            )
          )}
          {nav.subItems && (isExpanded || isHovered || isMobileOpen) && (
            <div
              ref={(el) => {
                subMenuRefs.current[`${menuType}-${index}`] = el;
              }}
              className="overflow-hidden transition-all duration-300"
              style={{
                height:
                  openSubmenu?.type === menuType && openSubmenu?.index === index
                    ? `${subMenuHeight[`${menuType}-${index}`]}px`
                    : "0px",
              }}
            >
              <ul className="mt-2 space-y-1 ml-9">
                {nav.subItems.map((subItem) => (
                  <li key={subItem.name}>
                    <Link
                      to={subItem.path}
                      className={`menu-dropdown-item ${
                        isActive(subItem.path)
                          ? "menu-dropdown-item-active"
                          : "menu-dropdown-item-inactive"
                      }`}
                    >
                      {subItem.name}
                      <span className="flex items-center gap-1 ml-auto">
                        {subItem.new && (
                          <span
                            className={`ml-auto ${
                              isActive(subItem.path)
                                ? "menu-dropdown-badge-active"
                                : "menu-dropdown-badge-inactive"
                            } menu-dropdown-badge`}
                          >
                            new
                          </span>
                        )}
                        {subItem.pro && (
                          <span
                            className={`ml-auto ${
                              isActive(subItem.path)
                                ? "menu-dropdown-badge-active"
                                : "menu-dropdown-badge-inactive"
                            } menu-dropdown-badge`}
                          >
                            pro
                          </span>
                        )}
                      </span>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </li>
      ))}
    </ul>
  );

  return (
    <aside
      className={`fixed mt-16 flex flex-col lg:mt-0 top-0 px-5 left-0 bg-white dark:bg-gray-900 dark:border-gray-800 text-gray-900 h-screen transition-all duration-300 ease-in-out z-50 border-r border-gray-200 
        ${
          isExpanded || isMobileOpen
            ? "w-[290px]"
            : isHovered
            ? "w-[290px]"
            : "w-[90px]"
        }
        ${isMobileOpen ? "translate-x-0" : "-translate-x-full"}
        lg:translate-x-0`}
      onMouseEnter={() => !isExpanded && setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <div
        className={`py-8 flex ${
          !isExpanded && !isHovered ? "lg:justify-center" : "justify-start"
        }`}
      >
        <Link to="/">
          {isExpanded || isHovered || isMobileOpen ? (
            <img
              src="/images/logo/zion.jpg"
              alt="FMS Logo"
              width={150}
              height={40}
              className="rounded-lg object-contain"
            />
          ) : (
            <img
              src="/images/logo/zion.jpg"
              alt="FMS Logo"
              width={32}
              height={32}
              className="rounded-lg object-contain"
            />
          )}
        </Link>
      </div>
      <div className="flex flex-col overflow-y-auto duration-300 ease-linear no-scrollbar">
        <nav className="mb-6">
          <div className="flex flex-col gap-4">
            <div>
              <h2
                className={`mb-4 text-xs uppercase flex leading-[20px] text-gray-400 ${
                  !isExpanded && !isHovered
                    ? "lg:justify-center"
                    : "justify-start"
                }`}
              >
                {isExpanded || isHovered || isMobileOpen ? (
                  "FMS Menu"
                ) : (
                  <HorizontaLDots className="size-6" />
                )}
              </h2>
              {renderMenuItems(navItems, "main")}
            </div>
          </div>
        </nav>
      </div>
    </aside>
  );
};

export default FMSSidebar;
