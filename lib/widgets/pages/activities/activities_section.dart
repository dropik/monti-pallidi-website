import 'package:flutter/material.dart';
import 'package:flutter_gen/gen_l10n/app_localizations.dart';
import 'package:monti_pallidi_website/utils.dart';
import 'package:monti_pallidi_website/widgets/pages/constrainted_section.dart';

class ActivitiesSection extends StatelessWidget {
  const ActivitiesSection({super.key});

  @override
  Widget build(BuildContext context) {
    final appLocalizations = AppLocalizations.of(context);

    return ConstraintedSection(
      child: Container(
        padding: const EdgeInsets.symmetric(vertical: 16),
        child: Row(
          children: [
            Expanded(
              child: Column(
                children: [
                  ActivityCard(
                    title: appLocalizations.activities_trekking_title,
                    image: 'images/trekking.jpg',
                    description:
                        appLocalizations.activities_trekking_description,
                    externalUrl:
                        'https://www.fassa.com/it/cosa-fare/trekking-e-passeggiate',
                  )
                ],
              ),
            ),
            const SizedBox(width: 8),
            Expanded(
              child: Column(
                children: [],
              ),
            ),
            const SizedBox(width: 8),
            Expanded(
              child: Column(
                children: [],
              ),
            ),
          ],
        ),
      ),
    );
  }
}

class ActivityCard extends StatelessWidget {
  const ActivityCard({
    Key? key,
    required this.title,
    required this.image,
    required this.description,
    required this.externalUrl,
  }) : super(key: key);

  final String title;
  final String image;
  final String description;
  final String externalUrl;

  @override
  Widget build(BuildContext context) {
    final theme = Theme.of(context);
    final headlineMedium = theme.textTheme.headlineMedium?.copyWith(
      color: theme.colorScheme.onSurface,
    );
    final bodyMedium = theme.textTheme.bodyMedium?.copyWith(
      color: theme.colorScheme.onSurface,
    );
    final appLocalizations = AppLocalizations.of(context);

    return Card(
      clipBehavior: Clip.hardEdge,
      child: Column(
        children: [
          Container(
            clipBehavior: Clip.hardEdge,
            decoration: BoxDecoration(
              borderRadius: BorderRadius.circular(12),
            ),
            child: AspectRatio(
              aspectRatio: 4 / 3,
              child: Image.asset(
                image,
                fit: BoxFit.cover,
              ),
            ),
          ),
          Container(
            padding: const EdgeInsets.all(16),
            child: Column(
              crossAxisAlignment: CrossAxisAlignment.start,
              children: [
                Text(
                  title,
                  style: headlineMedium,
                ),
                const SizedBox(height: 32),
                Text(
                  description,
                  style: bodyMedium,
                ),
                const SizedBox(height: 32),
                Align(
                  alignment: Alignment.centerRight,
                  child: FilledButton(
                    onPressed: () {
                      goToExternal(externalUrl);
                    },
                    style: FilledButton.styleFrom(
                      fixedSize: const Size.fromHeight(40),
                    ),
                    child: Text(appLocalizations.activities_goto_text),
                  ),
                )
              ],
            ),
          )
        ],
      ),
    );
  }
}
