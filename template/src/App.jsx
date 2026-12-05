import { BrowserRouter as Router, Navigate, Route, Routes } from "react-router-dom";

import PublicLayout from "./layouts/PublicLayout";
import AdminLayout from "./layouts/AdminLayout";

import Landing from "./pages/public/Landing";

import DefaultDashboard from "./pages/dashboards/DefaultDashboard";
import EcommerceDashboard from "./pages/dashboards/EcommerceDashboard";
import CrmDashboard from "./pages/dashboards/CrmDashboard";
import FinanceDashboard from "./pages/dashboards/FinanceDashboard";
import ProjectsDashboard from "./pages/dashboards/ProjectsDashboard";

import Chat from "./pages/applications/Chat";
import EmailInbox from "./pages/applications/EmailInbox";
import ComposeEmail from "./pages/applications/ComposeEmail";
import Calendar from "./pages/applications/CalendarPage";
import Kanban from "./pages/applications/Kanban";
import Todo from "./pages/applications/Todo";
import FileManager from "./pages/applications/FileManager";
import Contacts from "./pages/applications/Contacts";
import Notes from "./pages/applications/Notes";
import Tickets from "./pages/applications/Tickets";

import Users from "./pages/users/Users";
import UserProfile from "./pages/users/UserProfile";
import AddUser from "./pages/users/AddUser";
import Roles from "./pages/users/Roles";

import Products from "./pages/ecommerce/Products";
import AddProduct from "./pages/ecommerce/AddProduct";
import Categories from "./pages/ecommerce/Categories";
import Orders from "./pages/ecommerce/Orders";
import Customers from "./pages/ecommerce/Customers";
import Inventory from "./pages/ecommerce/Inventory";

import Transactions from "./pages/finance/Transactions";
import Payments from "./pages/finance/Payments";
import Invoices from "./pages/finance/Invoices";
import Expenses from "./pages/finance/Expenses";
import Reports from "./pages/finance/Reports";
import Wallets from "./pages/finance/Wallets";
import FinanceCards from "./pages/finance/Cards";
import Loans from "./pages/finance/Loans";
import UpiPayments from "./pages/finance/UpiPayments";

import ProjectList from "./pages/projects/ProjectList";
import Tasks from "./pages/projects/Tasks";
import Team from "./pages/projects/Team";
import ProjectCalendar from "./pages/projects/ProjectCalendar";

import Buttons from "./pages/ui/Buttons";
import BadgesAvatars from "./pages/ui/BadgesAvatars";
import AlertsToasts from "./pages/ui/AlertsToasts";
import Cards from "./pages/ui/Cards";
import ModalsDrawers from "./pages/ui/ModalsDrawers";
import TabsAccordions from "./pages/ui/TabsAccordions";
import ProgressLoading from "./pages/ui/ProgressLoading";
import NavigationUI from "./pages/ui/NavigationUI";
import FormElements from "./pages/ui/FormElements";
import FormWizard from "./pages/ui/FormWizard";
import TablesUI from "./pages/ui/TablesUI";
import ChartsUI from "./pages/ui/ChartsUI";
import AdvancedUI from "./pages/ui/AdvancedUI";

import Profile from "./pages/utility/Profile";
import Settings from "./pages/utility/Settings";
import Notifications from "./pages/utility/Notifications";
import HelpCenter from "./pages/utility/HelpCenter";
import Pricing from "./pages/utility/Pricing";
import FAQ from "./pages/utility/FAQ";
import Blank from "./pages/utility/Blank";

import Login from "./pages/auth/Login";
import Register from "./pages/auth/Register";
import ForgotPassword from "./pages/auth/ForgotPassword";
import ResetPassword from "./pages/auth/ResetPassword";
import VerifyEmail from "./pages/auth/VerifyEmail";
import LockScreen from "./pages/auth/LockScreen";

import NotFound from "./pages/utility/NotFound";
import ServerError from "./pages/utility/ServerError";

export default function App() {
  return (
    <Router>
      <Routes>
        {/* Public marketing site */}
        <Route element={<PublicLayout />}>
          <Route path="/" element={<Landing />} />
        </Route>

        {/* Standalone authentication screens */}
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/forgot-password" element={<ForgotPassword />} />
        <Route path="/reset-password" element={<ResetPassword />} />
        <Route path="/verify-email" element={<VerifyEmail />} />
        <Route path="/lock-screen" element={<LockScreen />} />

        {/* Full-screen error states */}
        <Route path="/404" element={<NotFound />} />
        <Route path="/500" element={<ServerError />} />

        {/* Admin application */}
        <Route path="/dashboard" element={<AdminLayout />}>
          <Route index element={<DefaultDashboard />} />
          <Route path="ecommerce" element={<EcommerceDashboard />} />
          <Route path="crm" element={<CrmDashboard />} />
          <Route path="finance" element={<FinanceDashboard />} />
          <Route path="projects" element={<ProjectsDashboard />} />
        </Route>

        <Route path="/apps" element={<AdminLayout />}>
          <Route path="chat" element={<Chat />} />
          <Route path="email" element={<EmailInbox />} />
          <Route path="email/compose" element={<ComposeEmail />} />
          <Route path="calendar" element={<Calendar />} />
          <Route path="kanban" element={<Kanban />} />
          <Route path="todo" element={<Todo />} />
          <Route path="files" element={<FileManager />} />
          <Route path="contacts" element={<Contacts />} />
          <Route path="notes" element={<Notes />} />
          <Route path="tickets" element={<Tickets />} />
        </Route>

        <Route path="/users" element={<AdminLayout />}>
          <Route index element={<Users />} />
          <Route path="profile" element={<UserProfile />} />
          <Route path="add" element={<AddUser />} />
          <Route path="roles" element={<Roles />} />
        </Route>

        <Route path="/ecommerce" element={<AdminLayout />}>
          <Route path="products" element={<Products />} />
          <Route path="products/add" element={<AddProduct />} />
          <Route path="categories" element={<Categories />} />
          <Route path="orders" element={<Orders />} />
          <Route path="customers" element={<Customers />} />
          <Route path="inventory" element={<Inventory />} />
        </Route>

        <Route path="/finance" element={<AdminLayout />}>
          <Route path="transactions" element={<Transactions />} />
          <Route path="payments" element={<Payments />} />
          <Route path="invoices" element={<Invoices />} />
          <Route path="expenses" element={<Expenses />} />
          <Route path="reports" element={<Reports />} />
          <Route path="wallets" element={<Wallets />} />
          <Route path="cards" element={<FinanceCards />} />
          <Route path="loans" element={<Loans />} />
          <Route path="upi" element={<UpiPayments />} />
        </Route>

        <Route path="/projects" element={<AdminLayout />}>
          <Route index element={<ProjectList />} />
          <Route path="tasks" element={<Tasks />} />
          <Route path="team" element={<Team />} />
          <Route path="calendar" element={<ProjectCalendar />} />
        </Route>

        <Route path="/ui" element={<AdminLayout />}>
          <Route path="buttons" element={<Buttons />} />
          <Route path="badges" element={<BadgesAvatars />} />
          <Route path="alerts" element={<AlertsToasts />} />
          <Route path="cards" element={<Cards />} />
          <Route path="modals" element={<ModalsDrawers />} />
          <Route path="tabs" element={<TabsAccordions />} />
          <Route path="progress" element={<ProgressLoading />} />
          <Route path="navigation" element={<NavigationUI />} />
          <Route path="forms" element={<FormElements />} />
          <Route path="form-wizard" element={<FormWizard />} />
          <Route path="tables" element={<TablesUI />} />
          <Route path="charts" element={<ChartsUI />} />
          <Route path="advanced" element={<AdvancedUI />} />
        </Route>

        <Route element={<AdminLayout />}>
          <Route path="/profile" element={<Profile />} />
          <Route path="/settings" element={<Settings />} />
          <Route path="/notifications" element={<Notifications />} />
          <Route path="/help" element={<HelpCenter />} />
          <Route path="/pricing" element={<Pricing />} />
          <Route path="/faq" element={<FAQ />} />
          <Route path="/blank" element={<Blank />} />
        </Route>

        {/* Legacy route kept for bookmarks from the original starter */}
        <Route path="/transactions" element={<Navigate to="/finance/transactions" replace />} />

        <Route path="*" element={<NotFound />} />
      </Routes>
    </Router>
  );
}
