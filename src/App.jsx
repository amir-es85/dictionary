
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { clinetprovider } from '../clientprovider';
import Dictionary from './dictionary';


function App() {
 

  return (
    <>
     <QueryClientProvider client={clinetprovider}>

<Dictionary />
     </QueryClientProvider>
    </>
  )
}

export default App
