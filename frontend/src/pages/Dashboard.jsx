import { authAPI } from '../api/api';
import { useNavigate } from 'react-router-dom';
import LocalHospitalIcon from '@mui/icons-material/LocalHospital';
import EventAvailableIcon from '@mui/icons-material/EventAvailable';
import HistoryIcon from '@mui/icons-material/History';
import AdminPanelSettingsIcon from '@mui/icons-material/AdminPanelSettings';

function Dashboard() {
  const navigate = useNavigate();
  const username = localStorage.getItem('username') || 'User';
  const isStaff = localStorage.getItem('is_staff') === 'true';

  const actions = [
    {
      title: 'Madaktari',
      description: 'Angalia orodha ya madaktari waliopo na wataalamu wao.',
      label: 'Angalia sasa',
      icon: <LocalHospitalIcon />,
      onClick: () => navigate('/doctors'),
    },
    {
      title: 'Weka appointment',
      description: 'Chagua daktari na muda unaokufaa kwa miadi yako.',
      label: 'Panga muda',
      icon: <EventAvailableIcon />,
      onClick: () => navigate('/book-appointment'),
    },
    {
      title: 'Appointments zangu',
      description: 'Fuatilia status na historia ya miadi yako yote.',
      label: 'Fuatilia',
      icon: <HistoryIcon />,
      onClick: () => navigate('/my-appointments'),
    },
  ];

  if (isStaff) {
    actions.push({
      title: 'Admin Panel',
      description: 'Simamia users, madaktari na miadi kutoka sehemu moja.',
      label: 'Fungua admin',
      icon: <AdminPanelSettingsIcon />,
      onClick: () => navigate('/admin'),
    });
  }

  const handleLogout = () => {
    authAPI.logout();
    navigate('/login');
  };

  return (
    <div className="welcome-section dashboard-shell">
      <div className="dashboard-hero">
        <div className="dashboard-hero-copy">
          <span className="dashboard-kicker">Jambo, leo ni siku yako ya kujisikia vizuri</span>
          <h1>Karibu, {username}</h1>
          <p>Simamia miadi yako na upate huduma ya afya kwa haraka na kwa urahisi.</p>

          <div className="dashboard-pills">
            <span className="dashboard-pill">Miadi rahisi</span>
            <span className="dashboard-pill">Huduma salama</span>
            <span className="dashboard-pill">Ufuatiliaji wa haraka</span>
          </div>
        </div>

        <div className="dashboard-health-panel" aria-label="Muhtasari wa dashboard">
          <div className="health-panel-orb health-panel-orb-one"></div>
          <div className="health-panel-orb health-panel-orb-two"></div>
          <div className="health-panel-icon"><LocalHospitalIcon /></div>
          <div className="health-panel-content">
            <span>Huduma unazohitaji</span>
            <strong>{actions.length} sehemu</strong>
            <small>Chagua huduma ili kuanza</small>
          </div>
        </div>
      </div>

      <div className="dashboard-section-heading">
        <div>
          <span>Quick access</span>
          <h2>Huduma zako</h2>
        </div>
        <p>Chagua moja ya huduma za msingi</p>
      </div>

      <div className="quick-actions dashboard-grid">
        {actions.map((action) => (
          <button
            key={action.title}
            type="button"
            className="action-card"
            onClick={action.onClick}
          >
            <span className="action-card-icon" aria-hidden="true">{action.icon}</span>
            <span className="action-card-label">{action.label}</span>
            <h3>{action.title}</h3>
            <p>{action.description}</p>
            <span className="action-card-arrow" aria-hidden="true">→</span>
          </button>
        ))}
      </div>

      <div className="dashboard-footer-actions">
        <button onClick={handleLogout} className="btn btn-secondary dashboard-logout">
          Logout
        </button>
      </div>
    </div>
  );
}

export default Dashboard;
