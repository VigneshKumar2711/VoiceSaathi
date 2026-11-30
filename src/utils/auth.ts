
export type User = {
  name: string
  email: string
}

type StoredUser = User & {
  passwordHash: string
}

const USERS_KEY = 'voiceSaathiUsers'
const CURRENT_USER_KEY = 'voiceSaathiCurrentUser'

const getUsers = (): StoredUser[] => {
  try {
    return JSON.parse(localStorage.getItem(USERS_KEY) || '[]')
  } catch {
    return []
  }
}

const hashPassword = async (password: string): Promise<string> => {
  const encoded = new TextEncoder().encode(password)
  const hash = await crypto.subtle.digest('SHA-256', encoded)

  return Array.from(new Uint8Array(hash))
    .map((byte) => byte.toString(16).padStart(2, '0'))
    .join('')
}

export const signup = async (
  name: string,
  email: string,
  password: string,
): Promise<{ success: boolean; message: string }> => {
  const normalizedEmail = email.trim().toLowerCase()

  if (!name.trim() || !normalizedEmail || password.length < 6) {
    return { success: false, message: 'Please provide valid details.' }
  }

  const users = getUsers()

  if (users.some((user) => user.email === normalizedEmail)) {
    return {
      success: false,
      message: 'An account with this email already exists.',
    }
  }

  const passwordHash = await hashPassword(password)

  const newUser: StoredUser = {
    name: name.trim(),
    email: normalizedEmail,
    passwordHash,
  }

  users.push(newUser)
  localStorage.setItem(USERS_KEY, JSON.stringify(users))

  const currentUser: User = {
    name: newUser.name,
    email: newUser.email,
  }

  localStorage.setItem(CURRENT_USER_KEY, JSON.stringify(currentUser))

  return { success: true, message: 'Account created successfully!' }
}

export const login = async (
  email: string,
  password: string,
): Promise<{ success: boolean; message: string }> => {
  const normalizedEmail = email.trim().toLowerCase()
  const users = getUsers()
  const user = users.find((item) => item.email === normalizedEmail)

  if (!user) {
    return { success: false, message: 'Account not found. Please sign up.' }
  }

  const passwordHash = await hashPassword(password)

  if (user.passwordHash !== passwordHash) {
    return { success: false, message: 'Incorrect password.' }
  }

  const currentUser: User = {
    name: user.name,
    email: user.email,
  }

  localStorage.setItem(CURRENT_USER_KEY, JSON.stringify(currentUser))

  return { success: true, message: 'Login successful!' }
}

export const getCurrentUser = (): User | null => {
  try {
    const user = localStorage.getItem(CURRENT_USER_KEY)
    return user ? (JSON.parse(user) as User) : null
  } catch {
    return null
  }
}

export const logout = (): void => {
  localStorage.removeItem(CURRENT_USER_KEY)
}
