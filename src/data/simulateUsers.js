import { nepalCities } from "./nepalCities"

export function generateUsers(count = 300) {

  const users = []

  for (let i = 0; i < count; i++) {

    const city = nepalCities[Math.floor(Math.random() * nepalCities.length)]

    const user = {
      id: i,
      city: city.name,
      lat: city.lat + (Math.random() - 0.5) * 0.05,
      lng: city.lng + (Math.random() - 0.5) * 0.05,
      active: Math.random() > 0.4
    }

    users.push(user)
  }

  return users
}