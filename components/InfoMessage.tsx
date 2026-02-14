type Props = {
  text: string
}

// receives text using props
export default function InfoMessage({ text }: Props) {
  return <p>{text}</p>
}