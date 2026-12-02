import { describe, expect, it } from "vitest";
import { contactSchema, interestSchema, newsletterSchema } from "@/lib/form-schemas";
describe("demo form schemas",()=>{
  it("accepts a complete contact inquiry",()=>expect(contactSchema.safeParse({name:"Tashi Dorji",email:"tashi@example.com",category:"General question",message:"I would like to learn more about the initiative."}).success).toBe(true));
  it("rejects malformed or incomplete inquiries",()=>expect(contactSchema.safeParse({name:"",email:"not-an-email",category:"",message:"short"}).success).toBe(false));
  it("validates interest and newsletter inputs",()=>{expect(interestSchema.safeParse({name:"Tashi",email:"tashi@example.com",message:"Please share future opportunities."}).success).toBe(true);expect(newsletterSchema.safeParse({email:"wrong"}).success).toBe(false)});
});
