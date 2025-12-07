import { useState, useEffect } from "react";
import { Alert, Linking } from "react-native";
import * as ImagePicker from "expo-image-picker";
import { useAuthActions, useUserData } from "../../../../store/useData.store";
import { CacheManager } from "../../../../utils/cache";
import { useAuth } from "../../../../api/hook/useAuth";
import { useCloudinaryUpload } from "./useCloudinaryUpload";

export function useProfile() {
  const authActions = useAuthActions();
  const user = useUserData();
  const authHook = useAuth();
  const cloudinary = useCloudinaryUpload();

  const [editing, setEditing] = useState(false);
  const [photoIndex, setPhotoIndex] = useState(-1);
  const [photoList, setPhotoList] = useState(user?.photos || []);
  const [userAvatar, setUserAvatar] = useState(user?.avatar || "");
  const [formData, setFormData] = useState({
    userName: user?.userName || "",
    bio: user?.bio || "",
    location: user?.location || "",
    status: user?.status || "",
    age: user?.age || "",
    gender: user?.gender || "",
    interests: user?.interests || [],
  });

  useEffect(() => {
    if (user) {
      setFormData({
        userName: user.userName || "",
        bio: user.bio || "",
        location: user.location || "",
        status: user.status || "",
        age: user.age || "",
        gender: user.gender || "",
        interests: user.interests || [],
      });
      setPhotoList(user.photos || []);
      setUserAvatar(user.avatar || "");
    }
  }, [user]);

  const requestPermission = async () => {
    const { status } = await ImagePicker.getMediaLibraryPermissionsAsync();
    if (status !== "granted") {
      const { status: newStatus } =
        await ImagePicker.requestMediaLibraryPermissionsAsync();
      if (newStatus !== "granted") {
        Alert.alert(
          "Permission Required",
          "Please allow access to photo library.",
        );
        return false;
      }
    }
    return true;
  };

  const pickImage = async () => {
    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Images,
      allowsEditing: true,
      aspect: [1, 1],
      quality: 0.8,
    });

    if (!result.canceled && result.assets?.[0]) {
      return result.assets[0].uri;
    }
    return null;
  };

  const updateAvatar = async () => {
    try {
      const hasPermission = await requestPermission();
      if (!hasPermission) return;

      const imageUri = await pickImage();
      if (!imageUri) return;

      setUserAvatar(imageUri);

      const cloudUrl = await cloudinary.uploadImage(imageUri);
      if (!cloudUrl) {
        setUserAvatar(user?.avatar || "");
        Alert.alert("Error", "Upload failed");
        return;
      }

      setUserAvatar(cloudUrl);

      authHook.updateUser.mutate(
        { avatar: cloudUrl },
        {
          onSuccess: () => {
            authActions.setUserDataPartial({ avatar: cloudUrl });
            Alert.alert("Success", "Avatar updated!");
          },
          onError: () => {
            setUserAvatar(user?.avatar || "");
            Alert.alert("Error", "Update failed");
          },
        },
      );
    } catch (error) {
      console.error("Avatar error:", error);
      setUserAvatar(user?.avatar || "");
    }
  };

  const addPhoto = async () => {
    try {
      const hasPermission = await requestPermission();
      if (!hasPermission) return;

      const imageUri = await pickImage();
      if (!imageUri) return;

      const tempPhotos = [...photoList, imageUri];
      setPhotoList(tempPhotos);

      const cloudUrl = await cloudinary.uploadImage(imageUri);
      if (!cloudUrl) {
        setPhotoList(photoList);
        Alert.alert("Error", "Upload failed");
        return;
      }

      const newPhotos = [...photoList, cloudUrl];
      setPhotoList(newPhotos);

      authHook.updateUser.mutate(
        { photos: newPhotos },
        {
          onSuccess: () => {
            authActions.setUserDataPartial({ photos: newPhotos });
            Alert.alert("Success", "Photo added!");
          },
          onError: () => {
            setPhotoList(photoList);
            Alert.alert("Error", "Update failed");
          },
        },
      );
    } catch (error) {
      console.error("Photo error:", error);
      setPhotoList(photoList);
    }
  };

  const deletePhoto = (index: number) => {
    Alert.alert("Delete Photo", "Are you sure?", [
      { text: "Cancel" },
      {
        text: "Delete",
        onPress: () => {
          const newPhotos = [...photoList];
          newPhotos.splice(index, 1);
          setPhotoList(newPhotos);
          setPhotoIndex(-1);

          authHook.updateUser.mutate(
            { photos: newPhotos },
            {
              onSuccess: () => {
                authActions.setUserDataPartial({ photos: newPhotos });
                Alert.alert("Success", "Photo deleted!");
              },
              onError: () => Alert.alert("Error", "Delete failed"),
            },
          );
        },
      },
    ]);
  };

  const toggleInterest = (interest: string) => {
    setFormData((prev) => {
      const interests = [...prev.interests];
      const index = interests.indexOf(interest);

      if (index > -1) {
        interests.splice(index, 1);
      } else {
        interests.push(interest);
      }

      return { ...prev, interests };
    });
  };

  const saveChanges = () => {
    authHook.updateUser.mutate(formData, {
      onSuccess: () => {
        authActions.setUserDataPartial(formData);
        setEditing(false);
        Alert.alert("Success", "Profile updated!");
      },
      onError: () => Alert.alert("Error", "Update failed"),
    });
  };

  const logout = async () => {
    try {
      await CacheManager.clearAllCache();
      authActions.resetState();
    } catch (error) {
      console.error("Logout error:", error);
    }
  };

  return {
    user,
    editing,
    photoIndex,
    photoList,
    userAvatar,
    formData,
    uploading: cloudinary.uploading,
    updateUser: authHook.updateUser,
    setEditing,
    setPhotoIndex,
    setFormData,
    updateAvatar,
    addPhoto,
    deletePhoto,
    toggleInterest,
    saveChanges,
    logout,
  };
}
