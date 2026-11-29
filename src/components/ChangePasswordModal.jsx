import { useEffect, useState } from "react";
import api, { apiError } from "../api/client";
import { rules } from "../utils/validators";
import Alert from "./Alert";
import Button from "./Button";
import Field from "./Field";

export default function ChangePasswordModal({ onClose }) {
  const [values, setValues] = useState({ currentPassword: "", newPassword: "" });
  const [errors, setErrors] = useState({});
  const [formError, setFormError] = useState("");
  const [done, setDone] = useState(false);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    const onKey = (e) => e.key === "Escape" && onClose();
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [onClose]);

  const onChange = (e) => setValues((v) => ({ ...v, [e.target.name]: e.target.value }));

  const onSubmit = async (e) => {
    e.preventDefault();
    setFormError("");

    const errs = {};
    if (!values.currentPassword) errs.currentPassword = "Current password is required";
    const pwError = rules.password(values.newPassword);
    if (pwError) errs.newPassword = pwError;
    setErrors(errs);
    if (Object.keys(errs).length) return;

    setSaving(true);
    try {
      await api.put("/auth/password", values);
      setDone(true);
    } catch (err) {
      const { message, fields } = apiError(err);
      setErrors(fields);
      setFormError(Object.keys(fields).length ? "" : message);
    } finally {
      setSaving(false);
    }
  };

  return (
    <div
      className="fixed inset-0 z-30 flex items-center justify-center bg-lime-950/40 p-4"
      onMouseDown={(e) => e.target === e.currentTarget && onClose()}
    >
      <div role="dialog" aria-modal="true" aria-labelledby="pw-title" className="w-full max-w-md rounded-2xl bg-white p-6 shadow-xl">
        <h2 id="pw-title" className="text-lg font-semibold">
          Change password
        </h2>

        {done ? (
          <div className="mt-4 space-y-4">
            <Alert type="success">Your password was updated.</Alert>
            <Button onClick={onClose} className="w-full">
              Close
            </Button>
          </div>
        ) : (
          <form onSubmit={onSubmit} noValidate className="mt-4 space-y-4">
            <Alert>{formError}</Alert>
            <Field
              label="Current password"
              name="currentPassword"
              type="password"
              autoFocus
              autoComplete="current-password"
              value={values.currentPassword}
              onChange={onChange}
              error={errors.currentPassword}
            />
            <Field
              label="New password"
              name="newPassword"
              type="password"
              autoComplete="new-password"
              value={values.newPassword}
              onChange={onChange}
              error={errors.newPassword}
              hint="8-16 characters, one uppercase letter and one special character"
            />
            <div className="flex gap-3 pt-1">
              <Button type="button" variant="ghost" onClick={onClose} className="flex-1">
                Cancel
              </Button>
              <Button type="submit" loading={saving} className="flex-1">
                Update password
              </Button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}