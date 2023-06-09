import 'package:flutter/material.dart';
import 'package:flutter_gen/gen_l10n/app_localizations.dart';
import 'package:monti_pallidi_website/widgets/room_card.dart';

class RifugioPage extends StatelessWidget {
  const RifugioPage({super.key});

  @override
  Widget build(BuildContext context) {
    final theme = Theme.of(context);
    final textTheme =
        theme.textTheme.apply(displayColor: theme.colorScheme.onSurface);
    final localization = AppLocalizations.of(context);

    return Padding(
      padding: const EdgeInsets.symmetric(horizontal: 32, vertical: 12),
      child: ListView(
        children: [
          Column(
            crossAxisAlignment: CrossAxisAlignment.start,
            children: [
              Padding(
                padding: const EdgeInsets.symmetric(horizontal: 32),
                child: Text(
                  localization.rifuge_rooms_title,
                  style: textTheme.displayMedium,
                ),
              ),
              IntrinsicHeight(
                child: Row(
                  mainAxisSize: MainAxisSize.max,
                  children: [
                    Expanded(
                      flex: 2,
                      child: RoomCard(
                        imagePath: 'images/matrimoniale.jpg',
                        onImageText: localization.room_most_sold,
                        headline: localization.room_double_name,
                        personsLine: localization.room_double_occupancy,
                        description: localization.room_double_description,
                      ),
                    ),
                    const SizedBox(width: 8),
                    Expanded(
                      flex: 1,
                      child: RoomCard(
                        imagePath: 'images/economy.jpg',
                        headline: localization.room_economy_name,
                        personsLine: localization.room_economy_occupancy,
                        description: localization.room_economy_description,
                      ),
                    ),
                  ],
                ),
              ),
              IntrinsicHeight(
                child: Row(
                  mainAxisSize: MainAxisSize.max,
                  children: [
                    Expanded(
                      flex: 1,
                      child: RoomCard(
                        imagePath: 'images/matrimoniale.jpg',
                        headline: localization.room_triple_name,
                        personsLine: localization.room_triple_occupancy,
                        description: localization.room_triple_description,
                      ),
                    ),
                    Expanded(
                      flex: 1,
                      child: RoomCard(
                        imagePath: 'images/matrimoniale.jpg',
                        headline: localization.room_triple_alpine_name,
                        personsLine: localization.room_triple_alpine_occupancy,
                        description:
                            localization.room_triple_alpine_description,
                      ),
                    ),
                    Expanded(
                      flex: 1,
                      child: RoomCard(
                        imagePath: 'images/matrimoniale.jpg',
                        headline: localization.room_appartment_name,
                        personsLine: localization.room_appartment_occupancy,
                        description: localization.room_appartment_description,
                      ),
                    ),
                  ],
                ),
              ),
            ],
          )
        ],
      ),
    );
  }
}
