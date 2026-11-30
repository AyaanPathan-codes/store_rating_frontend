import { useState } from "react";
import api, { apiError } from "../api/Client";
import { rules } from "../utils/validators";
import Alert from "./Alert";
import Button from "./Button";
import Field from "./Field";
import Modal from "./Modal";

export default function ChangePasswordModal({ onClose }) {
  const [values, setValues] = useState({ currentPassword: "", newPassword: "" });
  const [errors, setErrors] = useState({});
  const [formError, setFormError] = useState("");
  const [done, setDone] = useState(false);
  const [saving, setSaving] = useState(false);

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
    <Modal title="Change password" titleId="pw-title" onClose={onClose}>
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
          <Field label="Current password" name="currentPassword" type="password" autoFocus autoComplete="current-password" value={values.currentPassword} onChange={onChange} error={errors.currentPassword} />
          <Field label="New password" name="newPassword" type="password" autoComplete="new-password" value={values.newPassword} onChange={onChange} error={errors.newPassword} hint="8-16 characters, one uppercase letter and one special character" />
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
    </Modal>
  );
}