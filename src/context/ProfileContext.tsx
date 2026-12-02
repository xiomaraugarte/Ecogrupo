import AsyncStorage from '@react-native-async-storage/async-storage';
import {
    createContext,
    useContext,
    useEffect,
    useState,
    type ReactNode,
} from 'react';

import type { ImageSourcePropType } from 'react-native';

export interface UserProfile {
  firstName: string;
  lastName: string;
  photoUri: string | null;
}

interface ProfileContextType {
  profile: UserProfile;
  avatar: ImageSourcePropType;
  isLoaded: boolean;
  updateProfile: (profile: UserProfile) => Promise<void>;
}

const STORAGE_KEY = '@ecogrupo/userProfile';

const DEFAULT_PROFILE: UserProfile = {
  firstName: 'Xiomaro',
  lastName: 'Castro',
  photoUri: null,
};

const ProfileContext =
  createContext<ProfileContextType | null>(null);

export function ProfileProvider({
  children,
}: {
  children: ReactNode;
}) {
  const [profile, setProfile] =
    useState<UserProfile>(DEFAULT_PROFILE);

  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    const loadProfile = async () => {
      try {
        const savedProfile =
          await AsyncStorage.getItem(STORAGE_KEY);

        if (savedProfile) {
          setProfile({
            ...DEFAULT_PROFILE,
            ...JSON.parse(savedProfile),
          });
        }
      } catch (error) {
        console.error('Error loading profile:', error);
      } finally {
        setIsLoaded(true);
      }
    };

    loadProfile();
  }, []);

  const updateProfile = async (newProfile: UserProfile) => {
    await AsyncStorage.setItem(
      STORAGE_KEY,
      JSON.stringify(newProfile)
    );

    setProfile(newProfile);
  };

  const avatar: ImageSourcePropType = profile.photoUri
    ? { uri: profile.photoUri }
    : require('../../assets/images/foto_Xiomaro.png');

  return (
    <ProfileContext.Provider
      value={{
        profile,
        avatar,
        isLoaded,
        updateProfile,
      }}
    >
      {children}
    </ProfileContext.Provider>
  );
}

export function useProfile() {
  const context = useContext(ProfileContext);

  if (!context) {
    throw new Error(
      'useProfile must be used within ProfileProvider'
    );
  }

  return context;
}