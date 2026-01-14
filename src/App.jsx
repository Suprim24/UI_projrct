import React from 'react'
import Section1 from './assets/Components/Section-1/Section1'
import Section2 from './assets/Components/Section-2/Section2'

const App = () => {

const reviews = [
  {
    rank: 1,
    paragraph:
      "The service exceeded expectations with fast response times and excellent support. Everything worked smoothly and the overall experience felt premium and reliable.",
    status: "satisfied",
    image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e"
  },
  {
    rank: 2,
    paragraph:
      "Overall, the experience was very good with only minor issues. The quality was impressive and the team showed professionalism throughout the process.",
    status: "satisfied",
    image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330"
  },
  {
    rank: 3,
    paragraph:
      "The product was average and met basic expectations, but there is room for improvement in performance and user experience.",
    status: "satisfied",
    image: "https://images.unsplash.com/photo-1527980965255-d3b416303d12"
  },
  {
    rank: 4,
    paragraph:
      "The experience was below expectations due to delays and lack of proper communication. Some features did not work as promised.",
    status: "unsatisfied",
    image: "https://images.unsplash.com/photo-1524504388940-b1c1722653e1"
  },
  {
    rank: 5,
    paragraph:
      "The service was disappointing and failed to deliver the expected value. Support was slow and the overall quality needs serious improvement.",
    status: "unsatisfied",
    image: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d"
  }
];


  return (
    <div>
     <Section1 reviews={reviews} />
      <Section2/>

    </div>
  )
}

export default App