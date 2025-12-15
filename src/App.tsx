import { useDetections } from '@/services/detections';
import { DetectionsTable } from "@/components/detections-table"
import { DetectionsError } from '@/components/detections-error';

function App() {
  const { data, isError, fetchDetections } = useDetections();

  console.log(data)

  return (
    <main className='m-8'>
      <h1 className='mb-3 text-3xl font-bold'>Detections</h1>
      {isError ? (
        <div className='mx-auto max-w-lg'>
          <DetectionsError onRetry={() => fetchDetections(0)} />
        </div>
      ) : <DetectionsTable detections={data} />
      }
    </main>
  )
}

export default App
