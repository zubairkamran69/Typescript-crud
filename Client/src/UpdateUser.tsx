import { FormEvent, useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { getUser, updateUser } from './api';
import { UserInput } from './types';

interface UpdateRouteParams extends Record<string, string | undefined> {
  readonly id?: string;
}

interface UpdateUserProps {
  readonly onSaved?: (id: string) => void;
}

function isError(value: unknown): value is Error {
  return value instanceof Error;
}

function UpdateUser({ onSaved }: UpdateUserProps): React.JSX.Element {
  const routeParams = useParams<UpdateRouteParams>();
  const id: string | undefined = routeParams.id;
  const [name, setName] = useState<string>('');
  const [email, setEmail] = useState<string>('');
  const [age, setAge] = useState<string>('');
  const [errorMessage, setErrorMessage] = useState<string>('');
  const navigate = useNavigate();

  useEffect((): (() => void) | undefined => {
    if (id === undefined) {
      setErrorMessage('User id is missing');
      return undefined;
    }

    void getUser(id)
      .then((user) => {
        setName(user.name);
        setEmail(user.email);
        setAge(String(user.age));
      })
      .catch((error: unknown) => {
        setErrorMessage(isError(error) ? error.message : 'Unable to load user');
      });

    return undefined;
  }, [id]);

  const submit = async (event: FormEvent<HTMLFormElement>): Promise<void> => {
    event.preventDefault();

    if (id === undefined) {
      setErrorMessage('User id is missing');
      return;
    }

    const numericAge = Number(age);
    if (!Number.isInteger(numericAge) || numericAge < 0) {
      setErrorMessage('Age must be a positive whole number');
      return;
    }

    const input: UserInput = { name, email, age: numericAge };

    try {
      await updateUser(id, input);
      onSaved?.(id);
      navigate('/');
    } catch (error: unknown) {
      setErrorMessage(isError(error) ? error.message : 'Unable to update user');
    }
  };

  return (
    <div className="d-flex vh-100 bg-primary justify-content-center align-items-center">
      <div className="w-50 bg-white rounded p-3">
        <form onSubmit={(event: FormEvent<HTMLFormElement>): void => {
          void submit(event);
        }}>
          <h2>Update Users</h2>
          {errorMessage !== '' && (
            <div className="alert alert-danger" role="alert">{errorMessage}</div>
          )}
          <div className="mb-2">
            <label htmlFor="update-name">Name</label>
            <input
              id="update-name"
              type="text"
              placeholder="Enter Name"
              className="form-control"
              value={name}
              onChange={(event) => setName(event.target.value)}
            />
          </div>
          <div className="mb-2">
            <label htmlFor="update-email">Email</label>
            <input
              id="update-email"
              type="email"
              placeholder="Enter Email"
              className="form-control"
              value={email}
              onChange={(event) => setEmail(event.target.value)}
            />
          </div>
          <div className="mb-2">
            <label htmlFor="update-age">Age</label>
            <input
              id="update-age"
              type="text"
              placeholder="Enter Age"
              className="form-control"
              value={age}
              onChange={(event) => setAge(event.target.value)}
            />
          </div>
          <button type="submit" className="btn btn-success">Update</button>
        </form>
      </div>
    </div>
  );
}

export default UpdateUser;
