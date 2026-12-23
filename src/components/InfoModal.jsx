import { useUi } from '../context/uiContext';
import Modal from './common/Modal';
import DisclaimerContent from './DisclaimerContent';
import FaqContent from './FaqContent';
import PrivacyContent from './PrivacyContent';

const MODALS = {
  disclaimer: { title: 'Disclaimer', Content: DisclaimerContent },
  privacy: { title: 'Privacy & Data Protection Policy', Content: PrivacyContent },
  faq: { title: 'Frequently Asked Questions (FAQs)', Content: FaqContent },
};

export default function InfoModal() {
  const { activeModal, closeModal } = useUi();
  const modal = MODALS[activeModal];

  if (!modal) return null;

  const { title, Content } = modal;

  return (
    <Modal title={title} onClose={closeModal}>
      <Content closeModal={closeModal} />
    </Modal>
  );
}
