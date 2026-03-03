import { motion } from "framer-motion";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { api, type ContactMessageInput } from "@shared/routes";
import { useSubmitContact } from "@/hooks/use-contact";
import { GlowButton } from "@/components/ui/GlowButton";
import { Mail, MapPin, Loader2 } from "lucide-react";

export function Contact() {
  const { mutate, isPending } = useSubmitContact();
  
  const form = useForm<ContactMessageInput>({
    resolver: zodResolver(api.contact.create.input),
    defaultValues: {
      fullName: "",
      email: "",
      phone: "",
      service: "Custom Software",
      message: ""
    }
  });

  const onSubmit = (data: ContactMessageInput) => {
    mutate(data, {
      onSuccess: () => form.reset()
    });
  };

  const inputClass = "w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3.5 text-white placeholder:text-white/30 focus:outline-none focus:border-primary/50 focus:ring-1 focus:ring-primary/50 transition-all";

  return (
    <section id="contact" className="py-24 relative overflow-hidden">
      {/* Glows */}
      <div className="absolute right-0 bottom-0 w-[500px] h-[500px] bg-primary/10 blur-[150px] rounded-full pointer-events-none" />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="glass-panel rounded-[2.5rem] p-8 md:p-16">
          <div className="grid lg:grid-cols-2 gap-16 lg:gap-24">
            
            {/* Left Info */}
            <div>
              <h2 className="text-4xl md:text-5xl font-bold mb-6">Let's build something <span className="text-gradient-primary">extraordinary.</span></h2>
              <p className="text-white/60 text-lg mb-12">
                Ready to transform your digital infrastructure? Drop us a line and our engineering team will get back to you within 24 hours.
              </p>
              
              <div className="space-y-8">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-full bg-white/5 flex items-center justify-center shrink-0 text-primary">
                    <Mail size={20} />
                  </div>
                  <div>
                    <p className="text-sm text-white/40 mb-1">Email Us</p>
                    <p className="text-lg text-white">director@devlinksa.co.za</p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-full bg-white/5 flex items-center justify-center shrink-0 text-secondary">
                    <MapPin size={20} />
                  </div>
                  <div>
                    <p className="text-sm text-white/40 mb-1">Global HQ</p>
                    <p className="text-lg text-white">Durban, South Africa</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Right Form */}
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
              <div className="grid grid-cols-2 gap-6">
                <div>
                  <input {...form.register("fullName")} placeholder="Full Name" className={inputClass} />
                  {form.formState.errors.fullName && <p className="text-red-400 text-xs mt-1 px-2">{form.formState.errors.fullName.message}</p>}
                </div>
                <div>
                  <input {...form.register("email")} placeholder="Email Address" type="email" className={inputClass} />
                  {form.formState.errors.email && <p className="text-red-400 text-xs mt-1 px-2">{form.formState.errors.email.message}</p>}
                </div>
              </div>
              
              <div className="grid grid-cols-2 gap-6">
                <div>
                  <input {...form.register("phone")} placeholder="Phone (Optional)" className={inputClass} />
                </div>
                <div>
                  <select 
                    {...form.register("service")} 
                    className={`${inputClass} appearance-none bg-[#0a0a0c] text-white focus:bg-[#0a0a0c]`}
                  >
                    <option value="Custom Software" className="bg-[#0a0a0c]">Custom Software</option>
                    <option value="Cloud Architecture" className="bg-[#0a0a0c]">Cloud Architecture</option>
                    <option value="AI Integration" className="bg-[#0a0a0c]">AI Integration</option>
                    <option value="Mobile App" className="bg-[#0a0a0c]">Mobile App</option>
                    <option value="Other" className="bg-[#0a0a0c]">Other Inquiry</option>
                  </select>
                </div>
              </div>

              <div>
                <textarea 
                  {...form.register("message")} 
                  placeholder="Tell us about your project goals..." 
                  rows={4} 
                  className={`${inputClass} resize-none`} 
                />
                {form.formState.errors.message && <p className="text-red-400 text-xs mt-1 px-2">{form.formState.errors.message.message}</p>}
              </div>

              <GlowButton 
                type="submit" 
                disabled={isPending} 
                className="w-full py-4 text-lg"
              >
                {isPending ? (
                  <span className="flex items-center gap-2">
                    <Loader2 className="animate-spin" size={20} /> Transmitting...
                  </span>
                ) : "Send Message"}
              </GlowButton>
            </form>

          </div>
        </div>
      </div>
    </section>
  );
}
