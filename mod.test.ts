import { add } from './mod.ts'
import { assertEquals } from '@std/assert'

Deno.test('add', () => {
	const a = 9
	const b = 33
	const result = add(a, b)

	assertEquals(result, 42)
})
