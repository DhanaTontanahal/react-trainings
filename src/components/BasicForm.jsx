import { useState } from "react";

const initial = { name: "", email: "", password: "", agreed: false };

export default function BasicForm() {
  const [form, setForm] = useState(initial);
  const [errors, setErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);
  const [message, setMessage] = useState("");

  const onChange = (e) => {
    const { name, type, value, checked } = e.target;
    setForm((f) => ({ ...f, [name]: type === "checkbox" ? checked : value }));
  };

  const validate = () => {
    const e = {};
    if (!form.name.trim()) e.name = "Name is required";
    if (!/^\S+@\S+\.\S+$/.test(form.email)) e.email = "Enter a valid email";
    if (form.password.length < 6) e.password = "Min 6 characters";
    if (!form.agreed) e.agreed = "Please accept the terms";
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const onSubmit = async (ev) => {
    ev.preventDefault();
    setMessage("");
    if (!validate()) return;
    try {
      setSubmitting(true);
      // fake API
      await new Promise((r) => setTimeout(r, 800));
      setMessage("✅ Submitted! Inspect payload in console.");
      console.log("SUBMIT_PAYLOAD", form);
      setForm(initial);
    } catch (err) {
      setMessage("❌ Something went wrong. Try again.");
    } finally {
      setSubmitting(false);
    }
  };

  const field = (name) => ({
    name,
    value: form[name],
    onChange,
    "aria-invalid": Boolean(errors[name]) || undefined,
    "aria-describedby": errors[name] ? `${name}-error` : undefined,
  });

  return (
    <form onSubmit={onSubmit} style={styles.card}>
      <h2>Sign up</h2>

      <label style={styles.label}>Name</label>
      <input {...field("name")} style={styles.input} />
      {errors.name && <div id="name-error" style={styles.error}>{errors.name}</div>}

      <label style={styles.label}>Email</label>
      <input type="email" {...field("email")} style={styles.input} />
      {errors.email && <div id="email-error" style={styles.error}>{errors.email}</div>}

      <label style={styles.label}>Password</label>
      <input type="password" {...field("password")} style={styles.input} />
      {errors.password && <div id="password-error" style={styles.error}>{errors.password}</div>}

      <label style={{ ...styles.label, display: "flex", gap: 8 }}>
        <input
          type="checkbox"
          name="agreed"
          checked={form.agreed}
          onChange={onChange}
          aria-invalid={errors.agreed ? true : undefined}
          aria-describedby={errors.agreed ? "agreed-error" : undefined}
        />
        I accept the terms
      </label>
      {errors.agreed && <div id="agreed-error" style={styles.error}>{errors.agreed}</div>}

      <button
        type="submit"
        disabled={submitting}
        style={{ ...styles.button, opacity: submitting ? 0.7 : 1 }}
      >
        {submitting ? "Submitting…" : "Submit"}
      </button>

      {message && <p style={{ marginTop: 8 }}>{message}</p>}
    </form>
  );
}

const styles = {
  card: { maxWidth: 400, margin: "16px auto", padding: 16, border: "1px solid #e5e7eb", borderRadius: 12 },
  label: { fontWeight: 700, marginTop: 10, marginBottom: 6 },
  input: { width: "100%", padding: "10px 12px", border: "1px solid #e5e7eb", borderRadius: 8 },
  error: { color: "#b91c1c", fontSize: 12, marginTop: 4 },
  button: { marginTop: 14, padding: "10px 14px", background: "#1d4ed8", color: "#fff", border: 0, borderRadius: 8, cursor: "pointer" }
};
