import { useDetections } from '@/services/detections';
import { DetectionsTable } from "@/components/detections-table"
import { DetectionsError } from '@/components/detections-error';

function App() {
  const { data, isError, fetchDetections } = useDetections();

  return (
    <main className='p-8 h-[96vh]'>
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
