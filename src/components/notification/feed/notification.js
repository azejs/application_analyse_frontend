import React from 'react';
import { Snackbar, Alert } from '@mui/material';

const NotificationContext = React.createContext();

export const NotificationProvider = ({ children }) => {
  const [open, setOpen] = React.useState(false);
  const [notification, setNotification] = React.useState({
    type: 'success', // Par défaut, le type est 'success'
    message: '',
    description: '',
  });

  const showNotification = (type, message, description) => {
    setNotification({ type, message, description });
    setOpen(true);
  };

  const handleClose = () => {
    setOpen(false);
  };

  return (
    <NotificationContext.Provider value={{ showNotification }}>
      {children}
      <Snackbar
        open={open}
        autoHideDuration={6000} // Durée d'affichage de la notification (6 secondes)
        onClose={handleClose}
        anchorOrigin={{ vertical: 'top', horizontal: 'right' }} // Position de la notification
      >
        <Alert
          onClose={handleClose}
          severity={notification.type} // Type de notification (success, error, warning, info)
          sx={{ width: '100%' }}
        >
          {notification.message}
          {notification.description && (
            <div style={{ marginTop: '8px' }}>{notification.description}</div>
          )}
        </Alert>
      </Snackbar>
    </NotificationContext.Provider>
  );
};

export const useNotification = () => React.useContext(NotificationContext);