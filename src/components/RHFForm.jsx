import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";

const schema = z.object({
  name: z.string().min(1, "Name is required"),
  email: z.string().email("Enter a valid email"),
  password: z.string().min(6, "Min 6 characters"),
  agreed: z.literal(true, { errorMap: () => ({ message: "Please accept the terms" }) })
});

export default function RHFForm() {
  const { register, handleSubmit, formState: { errors, isSubmitting }, reset } =
    useForm({ resolver: zodResolver(schema), defaultValues: { name: "", email: "", password: "", agreed: false } });

  const onSubmit = async (values) => {
    await new Promise((r) => setTimeout(r, 800));
    console.log("RHF_SUBMIT", values);
    reset();
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} style={{ maxWidth: 420, margin: "16px auto", padding: 16, border: "1px solid #e5e7eb", borderRadius: 12 }}>
      <FormField label="Name" error={errors.name?.message}>
        <input {...register("name")} style={inp} />
      </FormField>
      <FormField label="Email" error={errors.email?.message}>
        <input type="email" {...register("email")} style={inp} />
      </FormField>
      <FormField label="Password" error={errors.password?.message}>
        <input type="password" {...register("password")} style={inp} />
      </FormField>
      <label style={{ display: "flex", alignItems: "center", gap: 8, marginTop: 10 }}>
        <input type="checkbox" {...register("agreed")} /> I accept the terms
      </label>
      {errors.agreed && <div style={{ color: "#b91c1c", fontSize: 12 }}>{errors.agreed.message}</div>}
      <button disabled={isSubmitting} style={{ marginTop: 12, padding: "10px 14px", background: "#16a34a", color: "#fff", border: 0, borderRadius: 8 }}>
        {isSubmitting ? "Submitting…" : "Submit"}
      </button>
    </form>
  );
}
const FormField = ({ label, error, children }) => (
  <div style={{ marginTop: 10 }}>
    <label style={{ fontWeight: 700, marginBottom: 6, display: "block" }}>{label}</label>
    {children}
    {error && <div style={{ color: "#b91c1c", fontSize: 12, marginTop: 4 }}>{error}</div>}
  </div>
);
const inp = { width: "100%", padding: "10px 12px", border: "1px solid #e5e7eb", borderRadius: 8 };
