import type { Spinner } from '@hugeicons/core-free-icons'
import { Loader } from 'lucide-react'
import React from 'react'

const Spiner = () => {
  return (
    <div>
      <Loader className='animate-spin'/>
    </div>
  )
}

export default Spiner
