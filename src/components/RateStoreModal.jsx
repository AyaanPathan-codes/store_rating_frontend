import { useState } from "react";
import api, { apiError } from "../api/client";
import Alert from "./Alert";
import Button from "./Button";
import Modal from "./Modal";
import StarPicker from "./StarPicker";

// one modal for both "submit" and "modify": the API upserts the (user, store) rating
export default function RateStoreModal({ store, onClose, onSaved }) {
  const [value, setValue] = useState(store.myRating || 0);
  const [error, setError] = useState("");
  const [saving, setSaving] = useState(false);
  const editing = Boolean(store.myRating);

  const submit = async (e) => {
    e.preventDefault();
    if (!value) {
      setError("Choose a rating from 1 to 5");
      return;
    }
    setSaving(true);
    setError("");
    try {
      await api.put(`/stores/${store.id}/rating`, { rating: value });
      onSaved(store);
    } catch (err) {
      setError(apiError(err).message);
      setSaving(false);
    }
  };

  return (
    <Modal title={editing ? "Edit your rating" : "Rate this store"} onClose={onClose}>
      <p className="mt-1 text-sm text-muted">{store.name}</p>
      <form onSubmit={submit} noValidate className="mt-5 space-y-4">
        <Alert>{error}</Alert>
        <StarPicker
          value={value}
          onChange={(n) => {
            setValue(n);
            setError("");
          }}
        />
        <p aria-live="polite" className="text-sm text-muted">
          {value ? `${value} out of 5` : "Select 1 to 5 stars"}
        </p>
        <div className="flex gap-3 pt-1">
          <Button type="button" variant="ghost" onClick={onClose} className="flex-1">
            Cancel
          </Button>
          <Button type="submit" loading={saving} className="flex-1">
            {editing ? "Update rating" : "Submit rating"}
          </Button>
        </div>
      </form>
    </Modal>
  );
}