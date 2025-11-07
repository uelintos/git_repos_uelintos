import { useState } from 'react';
import Profile from './components/Profile';
import Reposlist from './components/ReposList';

function App(){

  const [formVisible, setFormVisible] = useState(true);

return(
  <>
    <Profile userName="uelintos"/>
    <Reposlist userName="uelintos"/>
  </>
 )
}

export default App
