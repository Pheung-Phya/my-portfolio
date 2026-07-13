import { supabase } from "../lib/supabase";

export interface ContactFormData {
  name: string;
  email: string;
  subject: string;
  message: string;
}

export const contactService = {
  /**
   * Submits contact form data to the "contacts" table in Supabase.
   * Throws an error if the insertion fails.
   */
  async submitContactForm(data: ContactFormData) {
    const { error } = await supabase.from("contacts").insert([data]);
    
    if (error) {
      console.error("Supabase insert error:", error);
      throw new Error(error.message || "Something went wrong. Please try again.");
    }
    
    return true;
  }
};
