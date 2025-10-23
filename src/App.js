import logo from './logo.svg';
import './App.css';
import UserInfoContext from './context/UserInfoContext';
import BlogPage from './components/BlogPage';

export default function App() {

  const UserInfo = { username: "Alice", isAdmin: true };

  return (
    <UserInfoContext.Provider value={UserInfo}>
      <BlogPage />
    </UserInfoContext.Provider>
  );

}
