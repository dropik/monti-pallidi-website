import 'package:flutter/material.dart';
import 'package:flutter_gen/gen_l10n/app_localizations.dart';
import 'package:monti_pallidi_website/widgets/pages/constrainted_section.dart';
import 'package:monti_pallidi_website/widgets/pages/rifugio/adaptive_row.dart';
import 'package:monti_pallidi_website/widgets/pages/rifugio/room_card.dart';

class RoomsSection extends StatelessWidget {
  const RoomsSection({super.key});

  @override
  Widget build(BuildContext context) {
    final theme = Theme.of(context);
    final textTheme =
        theme.textTheme.apply(displayColor: theme.colorScheme.onSurface);
    final localization = AppLocalizations.of(context);
    final isMobile = MediaQuery.of(context).size.width <= 1100;

    return ConstraintedSection(
      isMobile: isMobile,
      child: Padding(
        padding: const EdgeInsets.symmetric(vertical: 12),
        child: Column(
          crossAxisAlignment: CrossAxisAlignment.start,
          children: [
            Padding(
              padding: !isMobile
                  ? const EdgeInsets.symmetric(horizontal: 32, vertical: 12)
                  : const EdgeInsets.symmetric(horizontal: 12, vertical: 12),
              child: Text(
                localization.rifuge_rooms_title,
                style: textTheme.displayMedium,
              ),
            ),
            AdaptiveRow(
              isMobile: isMobile,
              children: [
                Expanded(
                  flex: 2,
                  child: RoomCard(
                    imagePath: 'images/matrimoniale.jpg',
                    onImageText: localization.room_most_sold,
                    headline: localization.room_double_name,
                    personsLine: localization.room_double_occupancy,
                    description: localization.room_double_description,
                    imageScreenPercentage: !isMobile ? 0.5 : 0.6,
                    isMobile: isMobile,
                  ),
                ),
                Expanded(
                  flex: 1,
                  child: RoomCard(
                    imagePath: 'images/economy.jpg',
                    headline: localization.room_economy_name,
                    personsLine: localization.room_economy_occupancy,
                    description: localization.room_economy_description,
                    imageScreenPercentage: !isMobile ? 0.5 : 0.6,
                    isMobile: isMobile,
                  ),
                ),
              ],
            ),
            AdaptiveRow(
              isMobile: isMobile,
              children: [
                Expanded(
                  flex: 1,
                  child: RoomCard(
                    imagePath: 'images/triple.jpg',
                    headline: localization.room_triple_name,
                    personsLine: localization.room_triple_occupancy,
                    description: localization.room_triple_description,
                    imageScreenPercentage: !isMobile ? 0.4 : 0.6,
                    isMobile: isMobile,
                  ),
                ),
                Expanded(
                  flex: 1,
                  child: RoomCard(
                    imagePath: 'images/alpine.jpg',
                    headline: localization.room_triple_alpine_name,
                    personsLine: localization.room_triple_alpine_occupancy,
                    description: localization.room_triple_alpine_description,
                    imageScreenPercentage: !isMobile ? 0.4 : 0.6,
                    isMobile: isMobile,
                  ),
                ),
                Expanded(
                  flex: 1,
                  child: RoomCard(
                    imagePath: 'images/apartment.jpg',
                    headline: localization.room_apartment_name,
                    personsLine: localization.room_apartment_occupancy,
                    description: localization.room_apartment_description,
                    imageScreenPercentage: !isMobile ? 0.4 : 0.6,
                    isMobile: isMobile,
                  ),
                ),
              ],
            ),
          ],
        ),
      ),
    );
  }
}
