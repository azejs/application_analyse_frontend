import { useNotification } from './feed/notification';

const createNotification = (type, message, description) => {
  const { showNotification } = useNotification();
  showNotification(type, message, description);
};

export default createNotification;