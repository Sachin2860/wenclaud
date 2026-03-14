import { MessageCircle } from 'lucide-react'
import './WhatsAppButton.css'

export default function WhatsAppButton() {
  return (
    <a
      href="https://wa.me/917000000000?text=Hi%20WebSnipTech%2C%20I%27m%20interested%20in%20a%20website%20for%20my%20business!"
      target="_blank"
      rel="noopener noreferrer"
      className="whatsapp-float"
      aria-label="Chat on WhatsApp"
    >
      <MessageCircle size={28} fill="currentColor" />
      <span className="whatsapp-label">Chat with us</span>
    </a>
  )
}
