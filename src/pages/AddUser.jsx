import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import api, { apiError } from "../api/client";
import { validate } from "../utils/validators";
import Alert from "../components/Alert";
import Button from "../components/Button";
import Field from "../components/Field";

export default function AddUser() {
  const navigate = useNavigate();
  const [values, setValues] = useState({ name: "", email: "", address: "", password: "", role: "USER" });
  const [errors, setErrors] = useState({});
  const [formError, setFormError] = useState("");
  const [saving, setSaving] = useState(false);

  const onChange = (e) => setValues((v) => ({ ...v, [e.target.name]: e.target.value }));

  const onSubmit = async (e) => {
    e.preventDefault();
    setFormError("");

    const errs = validate(values, ["name", "email", "address", "password"]);
    setErrors(errs);
    if (Object.keys(errs).length) return;

    setSaving(true);
    try {
      await api.post("/admin/users", {
        ...values,
        name: values.name.trim(),
        email: values.email.trim(),
        address: values.address.trim(),
      });
      navigate("/admin/users", { state: { flash: "User created successfully." } });
    } catch (err) {
      const { message, fields } = apiError(err);
      setErrors(fields);
      setFormError(Object.keys(fields).length ? "" : message);
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="mx-auto max-w-xl">
      <Link to="/admin/users" className="text-sm text-muted underline">
        &larr; Back to users
      </Link>
      <h1 className="mb-5 mt-2 text-2xl font-semibold">Add user</h1>

      <form onSubmit={onSubmit} noValidate className="space-y-4 rounded-2xl border border-line bg-white p-6 shadow-sm">
        <Alert>{formError}</Alert>
        <Field label="Role" name="role" as="select" value={values.role} onChange={onChange} hint="Store owners can be linked to a store when you add it.">
          <option value="USER">Normal user</option>
          <option value="OWNER">Store owner</option>
          <option value="ADMIN">Admin</option>
        </Field>
        <Field label="Full name" name="name" value={values.name} onChange={onChange} error={errors.name} hint={`20-60 characters (${values.name.trim().length}/60)`} />
        <Field label="Email" name="email" type="email" value={values.email} onChange={onChange} error={errors.email} />
        <Field label="Address" name="address" as="textarea" rows={3} value={values.address} onChange={onChange} error={errors.address} hint={`Up to 400 characters (${values.address.trim().length}/400)`} />
        <Field label="Password" name="password" type="password" autoComplete="new-password" value={values.password} onChange={onChange} error={errors.password} hint="8-16 characters, one uppercase letter and one special character" />
        <div className="flex gap-3 pt-1">
          <Button type="button" variant="ghost" onClick={() => navigate("/admin/users")} className="flex-1">
            Cancel
          </Button>
          <Button type="submit" loading={saving} className="flex-1">
            Create user
          </Button>
        </div>
      </form>
    </div>
  );
}