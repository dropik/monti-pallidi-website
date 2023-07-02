import 'dart:math';

import 'package:flutter/material.dart';
import 'package:flutter_gen/gen_l10n/app_localizations.dart';
import 'package:monti_pallidi_website/media_query_helper.dart';
import 'package:monti_pallidi_website/theme_extensions.dart';
import 'package:monti_pallidi_website/widgets/pages/constrainted_section.dart';

class RestaurantSection extends StatelessWidget {
  const RestaurantSection({super.key});

  @override
  Widget build(BuildContext context) {
    final theme = Theme.of(context);
    final colorScheme = theme.colorScheme;
    final onPrimaryText = theme.textTheme.apply(
        displayColor: colorScheme.onPrimary, bodyColor: colorScheme.onPrimary);
    final localization = AppLocalizations.of(context);
    final mediaQuery = MediaQuery.of(context);

    return ConstraintedSection(
      child: SizedBox(
        height: min(mediaQuery.size.height, mediaQuery.size.width) * 0.9,
        child: Padding(
          padding: const EdgeInsets.symmetric(vertical: 32, horizontal: 16),
          child: _AdaptiveRestaurantGallery(
            child1: SizedBox(
              width: !mediaQuery.isMobile
                  ? double.infinity
                  : mediaQuery.size.width * 0.8,
              height: double.infinity,
              child: DecoratedBox(
                decoration: BoxDecoration(
                  image: DecorationImage(
                    image: const AssetImage(
                      'images/restaurant.jpg',
                    ),
                    fit: BoxFit.cover,
                    colorFilter: ColorFilter.mode(
                        colorScheme.overlay, BlendMode.hardLight),
                  ),
                  borderRadius: const BorderRadius.all(Radius.circular(12)),
                ),
                child: Padding(
                  padding: !mediaQuery.isMobile
                      ? const EdgeInsets.symmetric(horizontal: 64)
                      : const EdgeInsets.all(16),
                  child: Column(
                    crossAxisAlignment: CrossAxisAlignment.start,
                    children: [
                      Expanded(
                        flex: 1,
                        child: FractionallySizedBox(
                          widthFactor: !mediaQuery.isMobile ? 0.5 : 1,
                          child: Column(
                            crossAxisAlignment: CrossAxisAlignment.start,
                            mainAxisAlignment: MainAxisAlignment.end,
                            children: [
                              Text(
                                localization.restaurant_title,
                                style: onPrimaryText.displayMedium,
                              ),
                              const SizedBox(height: 8),
                              Text(
                                localization.restaurant_description,
                                style: onPrimaryText.bodyLarge,
                              ),
                            ],
                          ),
                        ),
                      ),
                      Expanded(
                          flex: !mediaQuery.isMobile ? 1 : 0,
                          child: Container()),
                    ],
                  ),
                ),
              ),
            ),
            child2: Container(
              width: !mediaQuery.isMobile
                  ? double.infinity
                  : mediaQuery.size.width * 0.5,
              height: double.infinity,
              clipBehavior: Clip.antiAlias,
              decoration: const BoxDecoration(
                borderRadius: BorderRadius.all(
                  Radius.circular(12),
                ),
              ),
              child: Image.asset(
                'images/polenta.jpg',
                fit: BoxFit.cover,
                color: colorScheme.overlay,
                colorBlendMode: BlendMode.hardLight,
              ),
            ),
            child3: Container(
              width: !mediaQuery.isMobile
                  ? double.infinity
                  : mediaQuery.size.width * 0.5,
              height: double.infinity,
              clipBehavior: Clip.antiAlias,
              decoration: const BoxDecoration(
                borderRadius: BorderRadius.all(
                  Radius.circular(12),
                ),
              ),
              child: Image.asset(
                'images/kaiser.jpg',
                fit: BoxFit.cover,
                color: colorScheme.overlay,
                colorBlendMode: BlendMode.hardLight,
              ),
            ),
          ),
        ),
      ),
    );
  }
}

class _AdaptiveRestaurantGallery extends StatelessWidget {
  final Widget child1;
  final Widget child2;
  final Widget child3;

  const _AdaptiveRestaurantGallery({
    required this.child1,
    required this.child2,
    required this.child3,
  });

  @override
  Widget build(BuildContext context) {
    final isMobile = MediaQuery.of(context).isMobile;
    if (!isMobile) {
      return Row(
        mainAxisSize: MainAxisSize.max,
        children: [
          Expanded(
            flex: 2,
            child: child1,
          ),
          const SizedBox(width: 8),
          Expanded(
            flex: 1,
            child: Column(
              children: [
                Expanded(
                  flex: 1,
                  child: child2,
                ),
                const SizedBox(height: 8),
                Expanded(
                  flex: 1,
                  child: child3,
                ),
              ],
            ),
          ),
        ],
      );
    } else {
      return ListView(
        scrollDirection: Axis.horizontal,
        children: [
          child1,
          const SizedBox(width: 8),
          child2,
          const SizedBox(width: 8),
          child3,
        ],
      );
    }
  }
}
