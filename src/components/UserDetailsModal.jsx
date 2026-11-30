import api, { apiError } from "../api/client";
import { useEffect, useState } from "react";
import Alert from "./Alert";
import Button from "./Button";
import Modal from "./Modal";
import RatingStars from "./RatingStars";
import RoleBadge from "./RoleBadge";
import Spinner from "./Spinner";

function Row({ label, children }) {
  return (
    <div className="grid grid-cols-3 gap-3 border-b border-lime-100 py-3 text-sm last:border-0">
      <dt className="text-muted">{label}</dt>
      <dd className="col-span-2 break-words font-medium">{children}</dd>
    </div>
  );
}

export default function UserDetailsModal({ userId, onClose }) {
  const [user, setUser] = useState(null);
  const [error, setError] = useState("");

  useEffect(() => {
    api
      .get(`/admin/users/${userId}`)
      .then((res) => setUser(res.data.user))
      .catch((err) => setError(apiError(err).message));
  }, [userId]);

  return (
    <Modal title="User details" onClose={onClose}>
      <div className="mt-4">
        <Alert>{error}</Alert>
        {!user && !error && <Spinner />}
        {user && (
          <dl>
            <Row label="Name">{user.name}</Row>
            <Row label="Email">{user.email}</Row>
            <Row label="Address">{user.address}</Row>
            <Row label="Role">
              <RoleBadge role={user.role} />
            </Row>
            {user.role === "OWNER" && (
              <>
                <Row label="Store">{user.store ? user.store.name : <span className="text-muted">No store assigned yet</span>}</Row>
                <Row label="Rating">
                  {user.store ? <RatingStars value={user.rating} /> : <span className="text-muted">-</span>}
                </Row>
              </>
            )}
          </dl>
        )}
      </div>
      <Button onClick={onClose} variant="ghost" autoFocus className="mt-4 w-full">
        Close
      </Button>
    </Modal>
  );
}