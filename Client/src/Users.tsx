import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { deleteUser, getUsers } from './api';
import { RequestState, UserOutput } from './types';

interface UserRowProps {
  readonly user: UserOutput;
  readonly onDelete: (id: string) => void;
}

function isError(value: unknown): value is Error {
  return value instanceof Error;
}

function UserRow({ user, onDelete }: UserRowProps): React.JSX.Element {
  return (
    <tr key={user._id}>
      <td>{user.name}</td>
      <td>{user.email}</td>
      <td>{user.age}</td>
      <td>
        <Link to={`/update/${user._id}`} className="btn btn-success">Update</Link>
        <button
          type="button"
          className="btn btn-danger ms-2"
          onClick={() => onDelete(user._id)}
        >
          Delete
        </button>
      </td>
    </tr>
  );
}

function Users(): React.JSX.Element {
  const [users, setUsers] = useState<readonly UserOutput[]>([]);
  const [requestState, setRequestState] = useState<RequestState>(RequestState.LOADING);
  const [errorMessage, setErrorMessage] = useState<string>('');

  const fetchUsers = async (): Promise<void> => {
    setRequestState(RequestState.LOADING);
    try {
      const result = await getUsers();
      setUsers(result);
      setRequestState(RequestState.SUCCESS);
    } catch (error: unknown) {
      setErrorMessage(isError(error) ? error.message : 'Unable to load users');
      setRequestState(RequestState.ERROR);
    }
  };

  useEffect((): (() => void) | undefined => {
    void fetchUsers();
    return undefined;
  }, []);

  const handleDelete = async (id: string): Promise<void> => {
    try {
      await deleteUser(id);
      await fetchUsers();
    } catch (error: unknown) {
      setErrorMessage(isError(error) ? error.message : 'Unable to delete user');
      setRequestState(RequestState.ERROR);
    }
  };

  return (
    <div className="d-flex vh-100 bg-primary justify-content-center align-items-center">
      <div className="w-50 bg-white rounded p-3">
        <Link to="/create" className="btn btn-success">Add+</Link>
        {requestState === RequestState.ERROR && (
          <div className="alert alert-danger mt-2" role="alert">{errorMessage}</div>
        )}
        {requestState === RequestState.LOADING ? (
          <div className="text-center mt-3">Loading users...</div>
        ) : (
          <table className="table mt-2">
            <thead>
              <tr>
                <th>Name</th>
                <th>Email</th>
                <th>Age</th>
                <th>Action</th>
              </tr>
            </thead>
            <tbody>
              {users.length > 0 ? (
                users.map((user: UserOutput) => (
                  <UserRow
                    key={user._id}
                    user={user}
                    onDelete={(id: string): void => {
                      void handleDelete(id);
                    }}
                  />
                ))
              ) : (
                <tr>
                  <td colSpan={4} className="text-center">No users found</td>
                </tr>
              )}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
}

export default Users;
