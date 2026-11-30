import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { apiError } from "../api/Client";
import { useAuth } from "../context/AuthContext";
import { homeFor } from "../utils/roles";
import { validate } from "../utils/validators";
import Alert from "../components/Alert";
import AuthShell from "../components/AuthShell";
import Button from "../components/Button";
import Field from "../components/Field";

export default function Signup() {
  const { signup } = useAuth();
  const navigate = useNavigate();
  const [values, setValues] = useState({ name: "", email: "", address: "", password: "" });
  const [errors, setErrors] = useState({});
  const [formError, setFormError] = useState("");
  const [loading, setLoading] = useState(false);

  const onChange = (e) => setValues((v) => ({ ...v, [e.target.name]: e.target.value }));

  const onSubmit = async (e) => {
    e.preventDefault();
    setFormError("");

    const errs = validate(values, ["name", "email", "address", "password"]);
    setErrors(errs);
    if (Object.keys(errs).length) return;

    setLoading(true);
    try {
      const user = await signup({ ...values, name: values.name.trim(), email: values.email.trim(), address: values.address.trim() });
      navigate(homeFor(user.role), { replace: true });
    } catch (err) {
      const { message, fields } = apiError(err);
      setErrors(fields);
      // field errors are shown under the inputs; anything else (e.g. "email already exists") goes on top
      setFormError(Object.keys(fields).length ? "" : message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <AuthShell
      title="Create your account"
      subtitle="Sign up to start rating stores"
      footer={
        <>
          Already have an account?{" "}
          <Link to="/login" className="font-semibold text-lime-950 underline">
            Sign in
          </Link>
        </>
      }
    >
      <form onSubmit={onSubmit} noValidate className="space-y-4">
        <Alert>{formError}</Alert>
        <Field label="Full name" name="name" autoComplete="name" value={values.name} onChange={onChange} error={errors.name} hint={`20-60 characters (${values.name.trim().length}/60)`} />
        <Field label="Email" name="email" type="email" autoComplete="email" value={values.email} onChange={onChange} error={errors.email} />
        <Field label="Address" name="address" as="textarea" rows={3} autoComplete="street-address" value={values.address} onChange={onChange} error={errors.address} hint={`Up to 400 characters (${values.address.trim().length}/400)`} />
        <Field label="Password" name="password" type="password" autoComplete="new-password" value={values.password} onChange={onChange} error={errors.password} hint="8-16 characters, one uppercase letter and one special character" />
        <Button type="submit" loading={loading} className="w-full">
          Create account
        </Button>
      </form>
    </AuthShell>
  );
}