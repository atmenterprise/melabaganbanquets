import { useUi } from '../context/uiContext';
import Modal from './common/Modal';
import CookieContent from './CookieContent';

const MODALS = {
  cookies: { title: 'Cookie Preferences', Content: CookieContent, size: 'small' },
};

export default function InfoModal() {
  const { activeModal, closeModal } = useUi();
  const modal = MODALS[activeModal];

  if (!modal) return null;

  const { title, Content, size } = modal;

  return (
    <Modal title={title} onClose={closeModal} size={size}>
      <Content closeModal={closeModal} />
    </Modal>
  );
}
