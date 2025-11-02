import { motion } from "framer-motion";
import { MessageCircle, Phone } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function FloatingButtons() {
  const handleWhatsAppClick = () => {
    console.log("WhatsApp clicked");
    window.open("https://wa.me/919876543210", "_blank");
  };

  const handleCallClick = () => {
    console.log("Call clicked");
    window.location.href = "tel:+919876543210";
  };

  return (
    <div className="fixed bottom-6 right-6 z-50 flex flex-col gap-3">
      <motion.div
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        transition={{ delay: 1, type: "spring" }}
      >
        <Button
          size="icon"
          onClick={handleWhatsAppClick}
          className="h-14 w-14 rounded-full bg-[#25D366] hover:bg-[#20BD5A] text-white shadow-lg animate-pulse"
          data-testid="button-whatsapp"
        >
          <MessageCircle className="h-6 w-6" />
        </Button>
      </motion.div>

      <motion.div
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        transition={{ delay: 1.2, type: "spring" }}
      >
        <Button
          size="icon"
          onClick={handleCallClick}
          className="h-14 w-14 rounded-full bg-primary hover:bg-primary/90 text-white shadow-lg"
          data-testid="button-call"
        >
          <Phone className="h-6 w-6" />
        </Button>
      </motion.div>
    </div>
  );
}
