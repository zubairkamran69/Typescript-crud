import { FormEvent, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { createUser } from './api';
import { UserInput } from './types';

interface CreateUserProps {
  readonly initialValues?: Partial<UserInput>;
}

function isError(value: unknown): value is Error {
  return value instanceof Error;
}

function CreateUser({ initialValues }: CreateUserProps): React.JSX.Element {
  const [name, setName] = useState<string>(initialValues?.name ?? '');
  const [email, setEmail] = useState<string>(initialValues?.email ?? '');
  const [age, setAge] = useState<string>(
    initialValues?.age === undefined ? '' : String(initialValues.age)
  );
  const [errorMessage, setErrorMessage] = useState<string>('');
  const navigate = useNavigate();

  const submit = async (event: FormEvent<HTMLFormElement>): Promise<void> => {
    event.preventDefault();
    const numericAge = Number(age);

    if (!Number.isInteger(numericAge) || numericAge < 0) {
      setErrorMessage('Age must be a positive whole number');
      return;
    }

    const input: UserInput = { name, email, age: numericAge };

    try {
      await createUser(input);
      navigate('/');
    } catch (error: unknown) {
      setErrorMessage(isError(error) ? error.message : 'Unable to create user');
    }
  };

  return (
    <div className="d-flex vh-100 bg-primary justify-content-center align-items-center">
      <div className="w-50 bg-white rounded p-3">
        <form onSubmit={(event: FormEvent<HTMLFormElement>): void => {
          void submit(event);
        }}>
          <h2>Add Users</h2>
          {errorMessage !== '' && (
            <div className="alert alert-danger" role="alert">{errorMessage}</div>
          )}
          <div className="mb-2">
            <label htmlFor="create-name">Name</label>
            <input
              id="create-name"
              type="text"
              placeholder="Enter Name"
              className="form-control"
              value={name}
              onChange={(event) => setName(event.target.value)}
            />
          </div>
          <div className="mb-2">
            <label htmlFor="create-email">Email</label>
            <input
              id="create-email"
              type="email"
              placeholder="Enter Email"
              className="form-control"
              value={email}
              onChange={(event) => setEmail(event.target.value)}
            />
          </div>
          <div className="mb-2">
            <label htmlFor="create-age">Age</label>
            <input
              id="create-age"
              type="text"
              placeholder="Enter Age"
              className="form-control"
              value={age}
              onChange={(event) => setAge(event.target.value)}
            />
          </div>
          <button type="submit" className="btn btn-success">Submit</button>
        </form>
      </div>
    </div>
  );
}

export default CreateUser;
