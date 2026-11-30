import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import api, { apiError } from "../api/client";
import useApiList from "../hooks/useApiList";
import { rules, validate } from "../utils/validators";
import Alert from "../components/Alert";
import Button from "../components/Button";
import Field from "../components/Field";

const ownerParams = { unassigned: "true", sortBy: "name", order: "asc" };

export default function AddStore() {
  const navigate = useNavigate();
  const [values, setValues] = useState({ name: "", email: "", address: "", ownerId: "" });
  const [errors, setErrors] = useState({});
  const [formError, setFormError] = useState("");
  const [saving, setSaving] = useState(false);
  // only owners that don't have a store yet (one owner = one store)
  const { data: owners, error: ownersError } = useApiList("/admin/users", ownerParams);

  const onChange = (e) => setValues((v) => ({ ...v, [e.target.name]: e.target.value }));

  const onSubmit = async (e) => {
    e.preventDefault();
    setFormError("");

    const errs = validate(values, ["email", "address"]);
    const nameErr = rules.storeName(values.name);
    if (nameErr) errs.name = nameErr;
    setErrors(errs);
    if (Object.keys(errs).length) return;

    setSaving(true);
    try {
      await api.post("/admin/stores", {
        name: values.name.trim(),
        email: values.email.trim(),
        address: values.address.trim(),
        ...(values.ownerId && { ownerId: Number(values.ownerId) }),
      });
      navigate("/admin/stores", { state: { flash: "Store created successfully." } });
    } catch (err) {
      const { message, fields } = apiError(err);
      setErrors(fields);
      setFormError(Object.keys(fields).length ? "" : message);
    } finally {
      setSaving(false);
    }
  };

  const noOwners = owners && owners.users.length === 0;

  return (
    <div className="mx-auto max-w-xl">
      <Link to="/admin/stores" className="text-sm text-muted underline">
        &larr; Back to stores
      </Link>
      <h1 className="mb-5 mt-2 text-2xl font-semibold">Add store</h1>

      <form onSubmit={onSubmit} noValidate className="space-y-4 rounded-2xl border border-line bg-white p-6 shadow-sm">
        <Alert>{formError || ownersError}</Alert>
        <Field label="Store name" name="name" value={values.name} onChange={onChange} error={errors.name} />
        <Field label="Store email" name="email" type="email" value={values.email} onChange={onChange} error={errors.email} />
        <Field label="Address" name="address" as="textarea" rows={3} value={values.address} onChange={onChange} error={errors.address} hint={`Up to 400 characters (${values.address.trim().length}/400)`} />
        <Field
          label="Store owner (optional)"
          name="ownerId"
          as="select"
          value={values.ownerId}
          onChange={onChange}
          error={errors.ownerId}
          hint={
            noOwners ? (
              <>
                No store owners without a store yet. <Link to="/admin/users/new" className="underline">Add a store owner</Link> first, or leave this empty.
              </>
            ) : (
              "You can also assign an owner later."
            )
          }
        >
          <option value="">No owner yet</option>
          {owners?.users.map((o) => (
            <option key={o.id} value={o.id}>
              {o.name} ({o.email})
            </option>
          ))}
        </Field>
        <div className="flex gap-3 pt-1">
          <Button type="button" variant="ghost" onClick={() => navigate("/admin/stores")} className="flex-1">
            Cancel
          </Button>
          <Button type="submit" loading={saving} className="flex-1">
            Create store
          </Button>
        </div>
      </form>
    </div>
  );
}