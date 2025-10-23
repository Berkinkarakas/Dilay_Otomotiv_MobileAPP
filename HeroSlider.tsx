import React, { useState, useRef, useEffect } from 'react';
import {
  View,
  ScrollView,
  Image,
  TouchableOpacity,
  StyleSheet,
  Dimensions,
  Text,
} from 'react-native';
import { colors, spacing, borderRadius, typography } from '../styles/theme';

const { width } = Dimensions.get('window');
const SLIDER_HEIGHT = 200;

interface SliderItem {
  _id: string;
  title?: string;
  subtitle?: string;
  image: string;
  link?: string;
  backgroundColor?: string;
}

// Sample slider data - you'll replace this with API data
const sampleSlides: SliderItem[] = [
  {
    _id: '1',
    title: 'Dilay Otomotiv',
    subtitle: 'Kaliteli Yedek Parça ve Hızlı Teslimat',
    image: 'https://via.placeholder.com/400x200/475569/ffffff?text=Dilay+Otomotiv',
    backgroundColor: colors.brand,
  },
  {
    _id: '2',
    title: '7/24 Çekici Hizmeti',
    subtitle: 'Acil Durumlarda Yanınızdayız',
    image: 'https://via.placeholder.com/400x200/334155/ffffff?text=Çekici+Hizmeti',
    backgroundColor: colors.brandDark,
  },
  {
    _id: '3',
    title: 'Özel İndirimler',
    subtitle: 'Seçili Ürünlerde %30\'a Varan İndirim',
    image: 'https://via.placeholder.com/400x200/10b981/ffffff?text=İndirimler',
    backgroundColor: colors.success,
  },
];

interface HeroSliderProps {
  slides?: SliderItem[];
  autoPlay?: boolean;
  autoPlayInterval?: number;
  onSlidePress?: (slide: SliderItem) => void;
}

export default function HeroSlider({
  slides = sampleSlides,
  autoPlay = true,
  autoPlayInterval = 4000,
  onSlidePress,
}: HeroSliderProps) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const scrollViewRef = useRef<ScrollView>(null);
  const intervalRef = useRef<NodeJS.Timeout | null>(null);

  useEffect(() => {
    if (autoPlay && slides.length > 1) {
      startAutoPlay();
    }
    return () => {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
      }
    };
  }, [autoPlay, slides.length]);

  const startAutoPlay = () => {
    if (intervalRef.current) {
      clearInterval(intervalRef.current);
    }
    intervalRef.current = setInterval(() => {
      setCurrentIndex(prevIndex => {
        const nextIndex = (prevIndex + 1) % slides.length;
        scrollViewRef.current?.scrollTo({
          x: nextIndex * width,
          animated: true,
        });
        return nextIndex;
      });
    }, autoPlayInterval);
  };

  const handleScroll = (event: any) => {
    const slideIndex = Math.round(event.nativeEvent.contentOffset.x / width);
    setCurrentIndex(slideIndex);
  };

  const handleSlidePress = (slide: SliderItem) => {
    onSlidePress?.(slide);
  };

  if (slides.length === 0) {
    return null;
  }

  return (
    <View style={styles.container}>
      <ScrollView
        ref={scrollViewRef}
        horizontal
        pagingEnabled
        showsHorizontalScrollIndicator={false}
        onMomentumScrollEnd={handleScroll}
        scrollEventThrottle={16}
      >
        {slides.map((slide, index) => (
          <TouchableOpacity
            key={slide._id}
            style={styles.slide}
            onPress={() => handleSlidePress(slide)}
            activeOpacity={0.9}
          >
            <View
              style={[
                styles.slideContent,
                { backgroundColor: slide.backgroundColor || colors.brand },
              ]}
            >
              {slide.image ? (
                <Image
                  source={{ uri: slide.image }}
                  style={styles.slideImage}
                  resizeMode="cover"
                />
              ) : (
                <View style={styles.placeholderImage} />
              )}
              
              {(slide.title || slide.subtitle) && (
                <View style={styles.textOverlay}>
                  {slide.title && (
                    <Text style={styles.slideTitle}>{slide.title}</Text>
                  )}
                  {slide.subtitle && (
                    <Text style={styles.slideSubtitle}>{slide.subtitle}</Text>
                  )}
                </View>
              )}
            </View>
          </TouchableOpacity>
        ))}
      </ScrollView>
      
      {/* Pagination Dots */}
      {slides.length > 1 && (
        <View style={styles.pagination}>
          {slides.map((_, index) => (
            <TouchableOpacity
              key={index}
              style={[
                styles.paginationDot,
                index === currentIndex && styles.paginationDotActive,
              ]}
              onPress={() => {
                setCurrentIndex(index);
                scrollViewRef.current?.scrollTo({
                  x: index * width,
                  animated: true,
                });
              }}
            />
          ))}
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    height: SLIDER_HEIGHT + 20, // Extra space for pagination
    marginVertical: spacing.md,
  },
  slide: {
    width,
    height: SLIDER_HEIGHT,
    paddingHorizontal: spacing.lg,
  },
  slideContent: {
    flex: 1,
    borderRadius: borderRadius.lg,
    overflow: 'hidden',
    position: 'relative',
  },
  slideImage: {
    width: '100%',
    height: '100%',
  },
  placeholderImage: {
    width: '100%',
    height: '100%',
    backgroundColor: colors.surfaceSoft,
  },
  textOverlay: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    padding: spacing.lg,
  },
  slideTitle: {
    ...typography.heading3,
    color: '#ffffff',
    marginBottom: spacing.xs,
  },
  slideSubtitle: {
    ...typography.body,
    color: 'rgba(255, 255, 255, 0.9)',
  },
  pagination: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    paddingTop: spacing.md,
  },
  paginationDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: colors.border,
    marginHorizontal: 4,
  },
  paginationDotActive: {
    backgroundColor: colors.brand,
    width: 24,
  },
});